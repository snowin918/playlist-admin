import React from 'react';
import Link from 'next/link';
import CenteredForm from 'layouts/centered-form';
import ForgotPassword from 'components/sample-forms/forgot-password';

const Index: React.FC = () => {
  return (
    <>
      <div className='wow animate__animated animate__fadeIn flex flex-col items-start justify-center w-full p-8 bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white lg:w-full lg:p-24'>
        <div className='-ml-5 text-base tracking-wider whitespace-nowrap'>
          <a className='logo flex items-center justify-start'>
            <svg width='50' height='50' viewBox='0 0 100 100'>
              <defs>
                <linearGradient id='gradient' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='0%' stop-color='#2563EB' />
                  <stop offset='100%' stop-color='#7c3aed' />
                </linearGradient>
              </defs>
              <circle
                cx='50'
                cy='50'
                r='40'
                stroke='url(#gradient)'
                stroke-width='12'
                fill='none'
              />
              <line
                x1='25'
                y1='50'
                x2='75'
                y2='50'
                stroke='url(#gradient)'
                stroke-width='12'
              />

              <line
                x1='20'
                y1='20'
                x2='80'
                y2='80'
                stroke='url(#gradient)'
                stroke-width='12'
              />
              <line
                x1='20'
                y1='80'
                x2='80'
                y2='20'
                stroke='url(#gradient)'
                stroke-width='12'
              />
            </svg>

            <span className='ml-2 mt-5 font-bold lg:leading-normal leading-normal text-3xl lg:text-4xl mb-5'>
              RangeTrainer.app
            </span>
          </a>
        </div>
        <CenteredForm
          title='Forgot password'
          subtitle='Please enter your email address to recover your password'
        >
          <ForgotPassword />
          <div className='w-full mt-2'>
            <span>
              <Link href='/login'>
                <a className='text-blue-500'>Go back to login</a>
              </Link>
            </span>
          </div>
        </CenteredForm>
      </div>
    </>
  );
};

export default Index;
