import { useState, useEffect } from 'react';
import TouchPad from 'components/Train/touchpad';
import clsx from 'clsx';
import { parseCookies, destroyCookie } from 'nookies';
import { NextPage } from 'next';
import axios from 'axios';
import Router from 'next/router';
import cookie from 'js-cookie';
import baseUrl from 'utils/baseUrl';
import expiredJwtCheck from 'utils/decode';
import Dropdown from 'components/dropdowns/train';

interface Props {
  username: string;
  email: string;
  user: any;
  queries: any;
  trainLogs: any;
}

const Train: NextPage<Props> = (props) => {
  const isServer = typeof window === 'undefined';
  const WOW = !isServer ? require('wow.js') : null;
  const [padData, setPadData] = useState('');
  const [touchId, setTouchId] = useState('');
  const [number, setNumber] = useState(Math.floor(Math.random() * 10) + 1);
  const [number2, setNumber2] = useState(Math.floor(Math.random() * 10) + 1);
  const [answer, setAnswer] = useState(0);
  const [module, setModule] = useState('addition');
  const [difficulty, setDifficulty] = useState('easy');
  const [correct, setCorrect] = useState(false);
  const [problem, setProblem] = useState('');
  const [log, setLog] = useState([]);
  const [logCount, setLogCount] = useState(0);
  const [disabled, setDisabled] = useState(true);
  const [warning, setWarning] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);
  const [timerOn, setTimerOn] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [sessionId, setSessionId] = useState('');
  const [enter, setEnter] = useState(false);
  const [touchConcat, setTouchConcat] = useState(0);
  const [gated, setGated] = useState(false);
  const [unfinishedSession, setUnfinishedSession] = useState(false);
  const [wasWanrned, setWasWarned] = useState(false);
  const trainLength = 30;

  useEffect(() => {
    if (started && !wasWanrned) {
      const warningText =
        'Are you sure you want to quit this training session? All progress will be lost.';
      const handleWindowClose = (e) => {
        if (!unfinishedSession) return;
        e.preventDefault();
        setWasWarned(true);
        return (e.returnValue = warningText);
      };
      const handleBrowseAway = () => {
        if (!unfinishedSession) return;
        setWasWarned(true);
        if (window.confirm(warningText)) return;
        Router.events.emit('routeChangeError');
        throw 'routeChange aborted.';
      };
      window.addEventListener('beforeunload', handleWindowClose);
      Router.events.on('routeChangeStart', handleBrowseAway);
      return () => {
        window.removeEventListener('beforeunload', handleWindowClose);
        Router.events.off('routeChangeStart', handleBrowseAway);
      };
    }
  }, [unfinishedSession]);

  //use next router to get the url query string
  //if window is not defined,

  async function getGated() {
    const url = `${baseUrl}/api/gateCheck`;
    const token = cookie.get('token');
    const payload = { headers: { Authorization: token } };
    const response = await axios.get(url, payload);
    console.log(response);
    if (response.data.count > 5) {
      setGated(true);
      //redirect to /addPremium
      Router.push('/addPremium');
    } else {
      setGated(false);
    }
  }

  useEffect(() => {
    if (time >= trainLength * 10) {
      saveSession();
      stopTraining();
    }
  }, [time]);

  useEffect(() => {
    if (props.user) {
      if (props.user.roles.length === 1) {
        getGated();
      } else {
        console.log('has a role');
      }
    }
  }, [sessionId]);

  var timerInterval;
  function runTimer() {
    var interval = 1000; // ms
    var expected = Date.now() + interval;
    let timeCount = 0;
    timerInterval = setTimeout(step, interval);
    async function step() {
      timeCount++;
      if (timeCount <= trainLength) {
        var dt = Date.now() - expected; // the drift (positive for overshooting)
        if (dt > interval) {
          // something really bad happened. Maybe the browser (tab) was inactive?
          // possibly special handling to avoid futile "catch up" run
        }
        setTime((prevTime) => prevTime + 10);
        console.log(timeCount);
        expected += interval;
        setTimeout(step, Math.max(0, interval - dt)); // take into account drift
      } else {
        stopTraining();
      }
    }
    console.log('timer started');
  }

  //timer loop

  function startTraining() {
    setStarted(true);
    setUnfinishedSession(true);
    runTimer();
    setTime(1);
    setTimer(0);
    setCorrectCount(0);
    setWrongCount(0);
    setLogCount(0);
    setTimerOn(true);
    setDisabled(false);
    setLog([]);
    setProblem('');
    setAnswer(0);
    getProblem();
    setTouchConcat(0);
    setSessionId(Math.random().toString(36).substring(2, 15));
  }

  async function stopTraining() {
    setStarted(false);
    setUnfinishedSession(false);
    clearTimeout(timerInterval);
    setStarted(false);
    setTime(0);
    setTimer(0);
    setTimerOn(false);
    setDisabled(true);
    setProblem('');
    setAnswer(0);
    setTouchConcat(0);
  }

  function getProblem() {
    if (module === 'addition') {
      setNumber(Math.floor(Math.random() * 20) + 1);
      setNumber2(Math.floor(Math.random() * 20) + 1);
      setAnswer(number + number2);
      setProblem(`${number} + ${number2} = `);
    } else if (module === 'subtraction') {
      let firstNum;
      let secondNum;
      let getNum1;
      let getNum2;
      do {
        getNum1 = Math.floor(Math.random() * 20) + 1;
        getNum2 = Math.floor(Math.random() * 20) + 1;
      } while (
        getNum2 === 0 ||
        getNum1 === 0 ||
        getNum2 === 1 ||
        getNum1 === 1 ||
        getNum1 === getNum2
      );

      if (getNum1 < getNum2) {
        setNumber(getNum2);
        setNumber2(getNum1);
        firstNum = getNum2;
        secondNum = getNum1;
      } else {
        setNumber(getNum1);
        setNumber2(getNum2);
        firstNum = getNum1;
        secondNum = getNum2;
      }
      setAnswer(firstNum - secondNum);
      setProblem(`${firstNum} - ${secondNum} = `);
    } else if (module === 'multiplication') {
      let firstNum;
      let secondNum;
      let getNum1;
      let getNum2;

      do {
        firstNum = Math.floor(Math.random() * 10) + 1;
        secondNum = Math.floor(Math.random() * 10) + 1;
      } while (
        secondNum === 0 ||
        firstNum === 0 ||
        secondNum === 1 ||
        firstNum === 1
      );
      setNumber(firstNum);
      setNumber2(secondNum);
      setAnswer(firstNum * secondNum);
      setProblem(`${firstNum} x ${secondNum} = `);
    } else if (module === 'division') {
      //get two random numbers that are divisible to a whole number, if not then get new numbers
      let firstNum;
      let secondNum;
      let getNum1;
      let getNum2;
      //dowhile loop while firstNum % secondNum !== 0
      do {
        getNum1 = Math.floor(Math.random() * 40) + 1;
        getNum2 = Math.floor(Math.random() * 40) + 1;
        if (getNum1 < getNum2) {
          firstNum = getNum2;
          secondNum = getNum1;
        } else {
          firstNum = getNum1;
          secondNum = getNum2;
        }
      } while (
        firstNum % secondNum !== 0 ||
        secondNum === 0 ||
        firstNum === 0 ||
        secondNum === 1 ||
        firstNum === 1 ||
        secondNum === firstNum
      );
      setNumber(firstNum);
      setNumber2(secondNum);
      setAnswer(firstNum / secondNum);
      setProblem(`${firstNum} / ${secondNum} = `);
    } else if (module === 'mixed') {
      setNumber(Math.floor(Math.random() * 10) + 1);
      setNumber2(Math.floor(Math.random() * 10) + 1);
      let random = Math.floor(Math.random() * 4) + 1;
      if (random === 1) {
        setAnswer(number + number2);
        setProblem(`${number} + ${number2} = `);
      } else if (random === 2) {
        setAnswer(number - number2);
        setProblem(`${number} - ${number2} = `);
      } else if (random === 3) {
        setAnswer(number * number2);
        setProblem(`${number} x ${number2} = `);
      } else if (random === 4) {
        setAnswer(number / number2);
        setProblem(`${number} / ${number2} = `);
      }
    }
  }

  async function logTry() {
    if (started) {
      setLogCount(logCount + 1);
      setLog([
        ...log,
        { problem: problem, answer: answer, correct: correct, time: time },
      ]);

      const logUrl = `${baseUrl}/api/trainLogs`;
      const token = cookie.get('token');
      let logCorrect;
      if (correct) {
        logCorrect = true;
      } else {
        logCorrect = false;
      }

      //calculate time spent on problem
      let timeSpent = 0;
      if (logCount > 0) {
        timeSpent = time - log[logCount - 1].time;
        console.log('timespend', timeSpent);
      } else {
        timeSpent = time;
      }

      //let dbuser equal user if user exists

      const payload = {
        params: {
          user: props.user._id,
          problem: problem,
          answer: answer,
          yourAnswer: touchConcat,
          correct: logCorrect,
          time: time - 1,
          module: module,
          difficulty: difficulty,
          sessionId: sessionId,
          timeSpent: timeSpent,
        },
        headers: { Authorization: token },
      };

      let response = await axios.put(logUrl, payload);

      console.log(response.data.log);
    }
    //if timer is 60 seconds or more, stop training
  }

  async function saveSession() {
    const sessionUrl = `${baseUrl}/api/trainSessions`;
    const token = cookie.get('token');
    //let dbUser = user?._id ? user._id : 'demo';
    const payload = {
      params: {
        user: props.user._id,
        module: module,
        difficulty: difficulty,
        correct: correctCount,
        logCount: logCount,
        wrong: wrongCount,
        time: time - 1,
        sessionId: sessionId,
      },
      headers: { Authorization: token },
    };

    let response = await axios.post(sessionUrl, payload);

    console.log(response.data);
  }

  useEffect(() => {
    if (disabled === false && padData === 'enter' && started) {
      setDisabled(true);
      logTry();
      getProblem();
      setPadData(null);
      setEnter(true);
      setTouchConcat(touchConcat);
      let answerInt = touchConcat;
      console.log('answer', typeof answer);
      console.log('touchconcat', typeof answerInt);
      if (answer == answerInt) {
        console.log('correct');
        setCorrect(true);
        setTouchConcat(0);
        setPadData(null);
        setCorrectCount(correctCount + 1);
      } else if (answer != answerInt) {
        console.log('wrong');
        setCorrect(false);
        setTouchConcat(0);
        setPadData(null);
        setWrongCount(wrongCount + 1);
      }
      console.log('correct count', correctCount);
      console.log('wrong count', wrongCount);
      const timer = setTimeout(() => {
        setDisabled(false);
        setCorrect(null);
        setEnter(false);
        setTouchConcat(0);
      }, 250);
    } else if (disabled === false && padData === 'clear' && started) {
      //setTouchConcat(touchConcat.slice(0, -1));
    } else {
      if (disabled === false && started && enter === false) {
        console.log('dont');
        //set padData to concatnated with previous padData
        // setTouchConcat(touchConcat + padData);
      } else {
        console.log('Slow down there partner!');
      }
    }
  }, [touchId]);

  return (
    <div className='h-full w-full lg:w-1/3 lg:mx-auto wow animate__animated animate__fadeIn flex flex-col items-start justify-center bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'>
      <div className='h-full w-full '>
        {/* <button
          onClick={() => startTraining(true)}
          disabled={started}
          className='mr-4 px-4 py-2 text-s font-bold text-white uppercase bg-blue-500 rounded-lg hover:bg-blue-600'
        >
          Start
        </button>
        <button className='px-4 py-2 text-s font-bold text-blue-500 uppercase bg-transparent border border-blue-500 rounded-lg hover:text-blue-700 hover:border-blue-700'></button> */}

        {/* create and input form for the user to put their answer in */}

        <div
          data-wow-delay='.25s'
          className={clsx(
            `relative h-full wow animate__animated animate__fadeIn touchpadOutput bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700`,
            correct && correct != null ? 'correct' : '',
            correct === false && enter == true ? 'wrong' : ''
          )}
        >
          {!started && <Dropdown module={module} passModuleData={setModule} />}
          <div className='dataLockup flex flex-col absolute'>
            <div className='start'>
              <div className='text-sm'>
                {('0' + Math.floor(30 - time / 10)).slice(-2)}
                {/* {('0' + (100 - ((time / 10) % 10))).slice(-2)} */}
              </div>
            </div>
            <div className='text-center flex text-sm'></div>
            <div className='text-center text-sm flex w-full'>{logCount}</div>
            <div className='text-center text-sm flex w-full'>
              Correct: {correctCount}
            </div>
            <div className='text-center text-sm flex w-full'>
              Wrong {wrongCount}
            </div>
          </div>
          <div className='trainLockup flex flex-col absolute'>
            {!started && (
              <button
                className='p-2 text-lg font-bold text-blue-600 uppercase bg-transparent border border-blue-600 rounded-lg hover:text-blue-800 hover:border-blue-800'
                onClick={() => startTraining()}
                disabled={started}
              >
                Start
              </button>
            )}
            {/* {started && (
              <IonButton
                disabled={!started}
                onClick={() => stopTraining(false)}
              >
                Stop
              </IonButton>
            )} */}
          </div>
          <div
            className={clsx(
              `text-center text-6xl w-full my-4`,
              disabled ? 'text-transparent' : '',
              !disabled ? '' : ''
            )}
          >
            {problem}
            {touchConcat}
            <div className='text-xsm'>{warning}</div>
          </div>
        </div>
      </div>
      <TouchPad
        passPadData={setPadData}
        passTouchId={setTouchId}
        disabled={disabled}
      />
    </div>
  );
};

export const getServerSideProps = async (ctx) => {
  const { token } = parseCookies(ctx);

  if (!token) {
    //get the current page and redirect to login page with the current page as a param icluding params on the params
    const redirect = ctx.resolvedUrl;

    if (redirect) {
      return {
        redirect: {
          destination: '/login?redirect=' + redirect,
          permanent: false,
        },
      };
    } else {
      return {
        redirect: {
          destination: '/login?redirect=train',
          permanent: false,
        },
      };
    }
  } else {
    //TODO this doesnt work
    if (expiredJwtCheck(token)) {
      cookie.remove('token');
      return {
        redirect: {
          destination: '/login?redirect=train',
          permanent: false,
        },
      };
    } else {
      try {
        const payload = { headers: { Authorization: token } };
        const url = `${baseUrl}/api/account`;
        const responseUser = await axios.get(url, payload);
        const user = responseUser.data;
        console.log('user', user);
        return {
          props: { queries: ctx.query, user: user },
        };
      } catch (error) {
        console.log(error);
        destroyCookie(ctx, 'token');
        console.log('destroyed token');
        return {
          redirect: {
            destination: '/login?redirect=train',
            permanent: false,
          },
        };
      }
    }
  }
};

export default Train;
