import React, { useEffect } from 'react';
import Link from 'next/link';
import Widget1 from 'components/dashboard/widget-1';
import { Label } from 'components/forms/label';
import { Hint } from 'components/forms/hint';
import { InputWrapper } from 'components/forms/input-wrapper';
import { parseCookies, destroyCookie } from 'nookies';
import { Select } from 'components/forms/select';
import cookie from 'js-cookie';
import expiredJwtCheck from 'utils/decode';
import axios from 'axios';
import baseUrl from '../utils/baseUrl';
import { FiActivity, FiUsers, FiExternalLink, FiClock } from 'react-icons/fi';
function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

const tabs = [
  { name: 'Addition', href: '#', current: true, classes: '' },
  {
    name: 'Subtraction',
    href: '#',
    current: false,
    classes: 'cursor-not-allowed',
  },
  {
    name: 'Multiplication',
    href: '#',
    current: false,
    classes: 'cursor-not-allowed',
  },
  {
    name: 'Division',
    href: '#',
    current: false,
    classes: 'cursor-not-allowed',
  },
  { name: 'Percentages', href: '#', current: false },
  {
    name: 'Decimals',
    href: '#',
    current: false,
    classes: 'cursor-not-allowed',
  },
];

function dashboard() {
  const [user, setUser] = React.useState(null);
  const [trainSessions, setTrainSessions] = React.useState(0);
  const [trainSessionCount, setTrainSessionCount] = React.useState(null);
  const [accuracy, setAccuracy] = React.useState(0);
  const [totalTimeSpent, setTotalTimeSpent] = React.useState(0);
  const [rank, setRank] = React.useState(1);
  const userHasTrained = trainSessions > 0;

  function secondsToHms(d) {
    d = Number(d);
    var h = Math.floor(d / 3600);
    var m = Math.floor((d % 3600) / 60);
    var s = Math.floor((d % 3600) % 60);

    var hDisplay = h > 0 ? h + (h == 1 ? ' hour ' : ' hours ') : '';
    var mDisplay = m > 0 ? m + (m == 1 ? ' minute ' : ' minutes ') : '';
    var sDisplay = s > 0 ? s + (s == 1 ? ' second' : ' seconds') : '';
    return hDisplay + mDisplay + sDisplay;
  }

  const getDashboardData = async () => {
    if (typeof window !== 'undefined') {
      // client-side-only code
      const token = cookie.get('token');
      const payload = { headers: { Authorization: token } };
      const url = `${baseUrl}/api/dashboard`;
      const response = await axios.get(url, payload);
      setUser(response.data);
      setTrainSessions(response.data.trainSessions);
      setTrainSessionCount(Object.keys(response.data.trainSessions).length);
      let count = Object.keys(response.data.trainSessions).length;
      let sessions = response.data.trainSessions;
      //count all the "correct" answers in all the Train Sessions
      let correctAnswers = 0;
      let totalAnswers = 0;
      let totalTimeSpent = 0;

      console.log('trainSessions', response.data.trainSessions);

      for (let i = 0; i < count; i++) {
        let trainSession = sessions[i];
        let trainSessionAnswers = trainSession.logCount;
        let trainSessionCorrectCount = trainSession.correct;
        let sessionTime = trainSession.time;
        totalTimeSpent += sessionTime;
        totalAnswers += trainSessionAnswers;
        correctAnswers += trainSessionCorrectCount;
        console.log('totaltime', totalTimeSpent);
        //console.log('correctAnswers', correctAnswers);
        //console.log('totalAnswers', totalAnswers);
      }
      //set accuracy to total correct answers divided by total answers rounded to two decimals

      //setAccuracy((correctAnswers / totalAnswers) * 100);
      //round to two decimals
      setAccuracy(Math.round((correctAnswers / totalAnswers) * 100));
      setTotalTimeSpent(totalTimeSpent);
      console.log('rank', parseInt(response.data.rank));
      setRank(parseInt(response.data.rank));
    }
  };

  useEffect(() => {
    if (!user && typeof window !== 'undefined') {
      getDashboardData();
    }
  }, []);

  return (
    <>
      <div className='wow animate__animated animate__fadeIn relative border-b border-gray-200 pb-5 sm:pb-0'>
        <div className='md:flex md:items-center md:justify-between'>
          <div className='text-xs font-light text-gray-500 uppercase'>
            Dashboard
          </div>
          <div className='mt-3 flex md:absolute md:top-3 md:right-0 md:mt-0'>
            {/* <button
              type='button'
              className='mr-3 inline-flex items-center rounded-md border border-gray-300 px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
            >
              Share
            </button> */}
            <Link href='/train'>
              <button
                type='button'
                className='inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
              >
                Train
              </button>
            </Link>
          </div>
        </div>
        <div className='sm:mt-4 mt-0'>
          {/* <div className='sm:hidden'>
            <InputWrapper outerClassName='sm:col-span-4'>
              <Label className='sr-only'>Select a tab</Label>
              <Select
                id='current-tab'
                name='current-tab'
                className='block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-indigo-500 sm:text-sm'
                options={[
                  { value: 'Addition', href: '#', current: false, key: 1 },
                  {
                    value: 'Subtraction',
                    href: '#',
                    current: false,
                    key: 2,
                  },
                  { value: 'Multiplication', href: '#', current: true, key: 3 },
                  { value: 'Division', href: '#', current: false, key: 4 },
                  { value: 'Percentages', href: '#', current: false, key: 5 },
                  { value: 'Decimals', href: '#', current: false, key: 6 },
                ]}
              />
            </InputWrapper>
          </div> */}
          <div className='hidden sm:block'>
            <nav className='-mb-px flex space-x-8'>
              {tabs.map((tab) => (
                <a
                  key={tab.name}
                  href={tab.href}
                  className={classNames(
                    tab.current
                      ? 'border-blue-600'
                      : 'border-transparent cursor-not-allowed opacity-50',
                    'whitespace-nowrap pb-4 px-1 border-b-2 text-sm'
                  )}
                  aria-current={tab.current ? 'page' : undefined}
                >
                  {tab.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
      {trainSessionCount > 0 && (
        <div className='wow animate__animated animate__fadeIn flex flex-col w-full mt-2 mb-2 lg:flex-row lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4'>
          <div className='w-full lg:w-1/4'>
            <Widget1
              title='Rank'
              description={rank}
              right={
                <FiUsers size={24} className='text-gray-500 stroke-current' />
              }
            />
          </div>
          <div className='w-full lg:w-1/4'>
            <Widget1
              title='Total Training Sessions'
              //set description to the count of train sessions for this user

              description={trainSessionCount}
              right={
                <FiActivity
                  size={24}
                  className='text-gray-500 stroke-current'
                />
              }
            />
          </div>
          <div className='w-full lg:w-1/4'>
            <Widget1
              title='Accuracy'
              description={accuracy + `%`}
              right={
                <FiExternalLink
                  size={24}
                  className='text-gray-500 stroke-current'
                />
              }
            />
          </div>
          <div className='w-full lg:w-1/4'>
            <Widget1
              title='Time Spent Training'
              description={secondsToHms(totalTimeSpent / 10)}
              right={
                <FiClock size={24} className='text-gray-500 stroke-current' />
              }
            />
          </div>
        </div>
      )}
      {trainSessionCount == 0 && (
        <>
          <div className='wow animate__animated animate__fadeIn flex flex-col w-full mt-2 mb-2 lg:flex-row lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4'>
            <div className='w-full'>
              You have not completed any training sessions yet.
            </div>
          </div>
        </>
      )}
    </>
  );
}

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
          destination: '/login?redirect=dashboard',
          permanent: false,
        },
      };
    }
  } else {
    if (expiredJwtCheck(token)) {
      cookie.remove('token');
      return {
        redirect: {
          destination: '/login?redirect=dashboard',
          permanent: false,
        },
      };
    } else {
      try {
        const payload = { headers: { Authorization: token } };
        const url = `${baseUrl}/api/account`;
        const responseUser = await axios.get(url, payload);
        const user = responseUser.data;
        const logUrl = `${baseUrl}/api/trainLogs`;

        const result = await axios.get(logUrl, payload);

        console.log(ctx.query);

        return {
          props: { trainLogs: result.data, queries: ctx.query, user: user },
        };
      } catch (error) {
        console.log(error);
        destroyCookie(ctx, 'token');
        console.log('destroyed token');
        return {
          redirect: {
            destination: '/login?redirect=dashboard',
            permanent: false,
          },
        };
      }
    }
  }
};

export default dashboard;
