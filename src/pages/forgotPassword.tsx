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
            <img src='/static/images/logo.png' />

            <span className='ml-0 mt-5 font-bold lg:leading-normal leading-normal text-3xl lg:text-4xl mb-5'>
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
