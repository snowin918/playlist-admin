import React from 'react';
import Link from 'next/link';
import CenteredForm from 'layouts/centered-form';
import CreateAccount from 'components/sample-forms/create-account';
import SocialAuth from 'components/Account/SocialAuth';
class Signup extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      signupWithEmail: false,
    };
  }

  render() {
    const { signupWithEmail } = this.state;
    return (
      <>
        <div className='wow animate__animated animate__fadeIn flex flex-col items-start justify-center w-full p-8 bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white lg:w-full lg:p-24'>
          <div className='-ml-5 text-base tracking-wider whitespace-nowrap'>
            <a className='logo flex items-center justify-start'>
              <svg width='50' height='50' viewBox='0 0 100 100'>
                <defs>
                  <linearGradient id='gradient' x1='0' y1='0' x2='1' y2='0'>
                    <stop offset='0%' stopColor='#2563EB' />
                    <stop offset='100%' stopColor='#7c3aed' />
                  </linearGradient>
                </defs>
                <circle
                  cx='50'
                  cy='50'
                  r='40'
                  stroke='url(#gradient)'
                  strokeWidth='12'
                  fill='none'
                />
                <line
                  x1='25'
                  y1='50'
                  x2='75'
                  y2='50'
                  stroke='url(#gradient)'
                  strokeWidth='12'
                />

                <line
                  x1='20'
                  y1='20'
                  x2='80'
                  y2='80'
                  stroke='url(#gradient)'
                  strokeWidth='12'
                />
                <line
                  x1='20'
                  y1='80'
                  x2='80'
                  y2='20'
                  stroke='url(#gradient)'
                  strokeWidth='12'
                />
              </svg>

              <span className='rtpFont ml-2 mt-5 font-bold lg:leading-normal leading-normal text-3xl lg:text-4xl mb-5'>
                RangeTrainer.app
              </span>
            </a>
          </div>
          <CenteredForm
            title='Create an account'
            // subtitle="Please enter your name, email address and password to create an account"
          >
            <div className='social-auth w-full flex mb-5'>
              <SocialAuth login={false} optin={true}></SocialAuth>
            </div>

            <div className='relative mt-2'>
              <div
                className='absolute inset-0 flex items-center'
                aria-hidden='true'
              ></div>
              <div
                onClick={() => {
                  this.setState({ signupWithEmail: !signupWithEmail });
                }}
                className='relative flex text-sm'
              >
                <span className='cursor-pointer text-xs bg-gray-25 mb-5 text-gray-500'>
                  Sign up with email
                </span>
              </div>
            </div>
            {signupWithEmail && <CreateAccount />}
            <div className='flex flex-row w-full mt-4'>
              <span className='mr-1'>Already have an account?</span>
              <span>
                <Link href='/login'>
                  <a className='text-blue-500'>Login here</a>
                </Link>
              </span>
            </div>
            <div className='w-full'>
              <span>
                <Link href='/forgotPassword'>
                  <a className='text-blue-500'>Forgot password?</a>
                </Link>
              </span>
            </div>
          </CenteredForm>
        </div>
      </>
    );
  }
}

export default Signup;
