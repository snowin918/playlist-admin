import React from 'react';
import InferNextPropsType from 'infer-next-props-type';
import { useState, useEffect } from 'react';
import { setCookie, parseCookies } from 'nookies';

export default function Cookie({
  cookieProp,
}: InferNextPropsType<typeof getServerSideProps>) {
  const [cookieAccepted, setCookieAccepted] = useState(true);
  const acceptedCookie = () => {
    setCookieAccepted(true);
    setCookie(null, 'CookieConsent', 'true', {
      maxAge: 30 * 24 * 60 * 60,
      path: '/',
      sameSite: 'lax',
    });
  };
  useEffect(() => {
    if (!cookieProp) {
      setCookieAccepted(false);
    }
  }, [cookieAccepted]);

  return (
    <>
      {!cookieAccepted ? (
        <div className='cookie-popup fixed max-w-lg bottom-3 right-3 left-3 sm:left-0 sm:right-0 mx-auto bg-white dark:bg-slate-900 shadow dark:shadow-gray-800 rounded-md py-5 px-6 z-50'>
          <p className='text-slate-400'>
            This website uses cookies to provide you with a great user
            experience. By using it, you accept our{' '}
            <a
              href='https://rangetrainer.app'
              target='_blank'
              className='text-emerald-600 dark:text-emerald-500 font-semibold'
            >
              use of cookies
            </a>
          </p>

          <div className='cookie-popup-actions text-right'>
            <button className='absolute border-none bg-none p-0 cursor-pointer font-semibold top-2 right-2'>
              <i
                onClick={() => acceptedCookie()}
                className='uil uil-times text-dark dark:text-slate-200 text-2xl'
              ></i>
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function getServerSideProps(ctx) {
  try {
    const cookies = parseCookies(ctx);
    //console.log(cookies.CookieConsent);

    if (cookies.CookieConsent === 'true') {
      return {
        props: {
          cookieProp: true,
        },
      };
    } else {
      return {
        props: {
          cookieProp: false,
        },
      };
    }
  } catch (error) {
    return {
      notFound: true,
    };
  }
}
