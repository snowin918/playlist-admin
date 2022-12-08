import React, { useEffect } from 'react';
import uuidv4 from 'uuid/v4';

//array an object with 20 objects, each with incrementing key property and value property
const buttons = [
  {
    key: '9',
    value: '9',
    delay: '0.1s',
  },
  {
    key: '8',
    value: '8',
    delay: '0.2s',
  },
  {
    key: '7',
    value: '7',
    delay: '0.3s',
  },
  {
    key: '6',
    value: '6',
    delay: '0.1s',
  },
  {
    key: '5',
    value: '5',
    delay: '0.2s',
  },
  {
    key: '4',
    value: '4',
    delay: '0.3s',
  },
  {
    key: '3',
    value: '3',
    delay: '0.1s',
  },
  {
    key: '2',
    value: '2',
    delay: '0.2s',
  },
  {
    key: '1',
    value: '1',
    delay: '0.3s',
  },
  {
    key: 'clear',
    value: 'clear',
    delay: '.1s',
  },
  {
    key: '0',
    value: '0',
    delay: '.2s',
  },
  {
    key: 'back',
    value: 'back',
    delay: '.3s',
  },
];

function TouchPad(props) {
  const touchHandler = (value) => {
    if (props.disabled == false) {
      let touchId = uuidv4();
      props.passPadData(value);
      props.passTouchId(touchId);
    }
  };

  return (
    <div className='w-full'>
      <div className='touchPad'>
        <div className='touchRow flex no-wrap'>
          <div
            onClick={() => touchHandler(1)}
            key='1'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton left wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            1
          </div>
          <div
            onClick={() => touchHandler(2)}
            key='2'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton middle wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            2
          </div>
          <div
            onClick={() => touchHandler(3)}
            key='3'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton right wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            3
          </div>
        </div>
        <div className='touchRow flex no-wrap'>
          <div
            onClick={() => touchHandler(4)}
            key='4'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton left wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            4
          </div>
          <div
            onClick={() => touchHandler(5)}
            key='5'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton middle wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            5
          </div>
          <div
            onClick={() => touchHandler(6)}
            key='6'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton right wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            6
          </div>
        </div>
        <div className='touchRow flex no-wrap'>
          <div
            onClick={() => touchHandler(7)}
            key='7'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton left wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            7
          </div>
          <div
            onClick={() => touchHandler(8)}
            key='8'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton middle wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            8
          </div>
          <div
            onClick={() => touchHandler(9)}
            key='9'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton right wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            9
          </div>
        </div>
        <div className='touchRow flex no-wrap'>
          <div
            onClick={() => touchHandler('clear')}
            key='clear'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton left wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            {'<'}
          </div>
          <div
            onClick={() => touchHandler(0)}
            key='0'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton middle wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            0
          </div>
          <div
            onClick={() => touchHandler('enter')}
            key='enter'
            data-wow-delay='.1s'
            disabled={props.disabled}
            className='touchPadButton right wow animate__animated animate__fadeIn select-none cursor-pointer text-3xl sm:border-grey-300 border-2 border-grey-300 hover:border-2 hover:border-gray-500 focus:outline-none py-4 text-center'
          >
            {'Enter'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TouchPad;
