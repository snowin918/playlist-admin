import React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { InputWrapper } from 'components/react-hook-form/input-wrapper';
import { useAppSelector } from 'store';
import { Label } from 'components/react-hook-form/label';
import { Input } from 'components/react-hook-form/input';
import Link from 'next/link';
import axios from 'axios';
import { ErrorMessage } from 'components/react-hook-form/error-message';
import catchErrors from 'utils/catchErrors';
import baseUrl from 'utils/baseUrl';
import { NextPage } from 'next';
import { handleLogin } from 'utils/auth';
import Text from 'components/login-2/text';
import Logo from 'components/landing/logo';
import Footer from 'components/login-2/footer';
import SocialAuth from 'components/Account/SocialAuth';
import { useRouter } from 'next/router';

export type FormProps = {
  email: string;
  password: string;
};

const INITIAL_USER = {
  email: '',
  password: '',
};

interface Props {
  url: string;
}

const Index: NextPage<Props> = (props) => {
  function createRipple(event) {
    const button = event.currentTarget;

    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];

    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  }
  const config = useAppSelector((state) => state.config);
  const [user, setUser] = React.useState(INITIAL_USER);
  const [disabled, setDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [signupWithEmail, setSignupWithEmail] = React.useState(false);
  const { name } = config;

  const methods = useForm<FormProps>({
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const {
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty, isValid },
  } = methods;

  const onSubmit = async (data: FormProps) => {
    try {
      setLoading(true);
      setDisabled(true);
      setError('');
      const url = `${baseUrl}/api/login`;
      const payload = { ...data };
      const response = await axios.post(url, payload);
      let redirect = props.url;
      handleLogin(response.data, redirect);
    } catch (error) {
      setLoading(false);
      setDisabled(false);
      catchErrors(error, setError);
      console.error(error);
      return false;
    }
  };

  // React.useEffect(() => {
  //   // const isUser = Object.values(user).every((el) => Boolean(el));
  //   // isUser ? setDisabled(false) : setDisabled(true);
  //   setLoading(false);
  // }, [user]);

  return (
    <>
      <div className='flex flex-row w-full h-screen overflow-hidden bg-white dark:bg-slate-900'>
        <div className='relative items-start justify-between hidden w-1/3 p-8 lg:flex lg:flex-col'>
          <Text />
          <Footer />
        </div>
        <div className='wow animate__animated animate__fadeIn flex flex-col items-start justify-center w-full p-8 bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white lg:w-full lg:p-24'>
          <div className='-ml-5 text-base tracking-wider whitespace-nowrap'>
            <a className='logo flex items-center justify-start'>
              <svg width='50' height='50' viewBox='0 0 100 100'>
                <defs>
                  <linearGradient id='gradient' x1='0' y1='0' x2='1' y2='0'>
                    <stop offset='0%' stopColor='#2563eb' />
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
              <span className='rtpFont mb-4 mt-4 ml-1 lg:leading-normal leading-normal text-xl lg:text-4xl letter-spacing-1'>
                rangetrainer
              </span>
            </a>
          </div>

          <div className='w-full'>
            {disabled != true && <SocialAuth url={props.url} />}
          </div>

          <div className='relative mt-6'>
            <div
              className='absolute inset-0 flex items-center'
              aria-hidden='true'
            ></div>
            <div
              onClick={() => {
                setSignupWithEmail(true);
              }}
              className='relative flex justify-center text-sm'
            >
              <span className='cursor-pointer text-xs bg-gray-25 mb-5 text-gray-500'>
                Sign in with email
              </span>
            </div>
          </div>
          {signupWithEmail && (
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
                <div className='space-y-6'>
                  <div className='grid grid-cols-1 gap-y-1 gap-x-2 sm:grid-cols-12'>
                    <InputWrapper outerClassName='sm:col-span-12'>
                      {error && <ErrorMessage>{error}</ErrorMessage>}
                      <Label id='email'>Email</Label>
                      <Input
                        id='email'
                        name='email'
                        type='email'
                        rules={{ required: 'Please enter a valid email' }}
                      />
                      {errors?.email?.message && (
                        <ErrorMessage>{errors.email.message}</ErrorMessage>
                      )}
                    </InputWrapper>

                    <InputWrapper outerClassName='sm:col-span-12'>
                      <Label id='password'>Password</Label>
                      <Input
                        id='password'
                        name='password'
                        type='password'
                        rules={{
                          required: 'Please enter a password',
                          minLength: {
                            value: 4,
                            message:
                              'Your password should be at least 4 characters',
                          },
                          maxLength: {
                            value: 32,
                            message:
                              'Your password should be no more than 32 characters',
                          },
                        }}
                      />
                      {errors?.password?.message && (
                        <ErrorMessage>{errors.password.message}</ErrorMessage>
                      )}
                    </InputWrapper>
                  </div>
                </div>

                <div className='flex justify-start space-x-2'>
                  <button
                    onClick={createRipple}
                    disabled={isSubmitting || loading}
                    type='button'
                    className='rtpFont rtpButton disabled:opacity-25 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:border-gray-700 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                  >
                    Cancel
                  </button>

                  <button
                    type='submit'
                    onClick={createRipple}
                    disabled={isSubmitting || loading}
                    className='rtpFont rtpButton disabled:opacity-25 inline-flex justify-center px-3 py-2 ml-3 text-sm font-medium text-white bg-blue-500 border border-transparent shadow-sm rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                  >
                    Submit
                  </button>
                </div>
                <div className='w-full'>
                  <span>
                    <Link href='/forgotPassword'>
                      <a className='text-blue-500'>Forgot password?</a>
                    </Link>
                  </span>
                </div>
              </form>
            </FormProvider>
          )}
          {/* <div className='flex flex-row w-full mt-8'>
            <span className='mr-1 text-secondary'>New user?</span>
            <span>
              <Link href='/signup'>
                <a className='text-blue-500'>Create account here</a>
              </Link>
            </span>
          </div> */}
        </div>
      </div>
    </>
  );
};

export const getServerSideProps = async (ctx) => {
  const url = ctx.query;
  return {
    props: { url },
  };
};

export default Index;
