//import LandingPageHeader from "components/landing/header";
import React from 'react';

const LandingPageHomeSection = () => {
  return (
    <>
      <section className='relative home-wrapper items-center overflow-hidden'>
        <div className='container z-2'>
          <div className='grid grid-cols-1 md:mt-44 mt-32 text-center'>
            <div className='wow animate__animated animate__fadeIn'>
              <h4 className='font-bold lg:leading-normal leading-normal text-4xl lg:text-5xl mb-5'>
                The best way to improve your poker skills
              </h4>
              <p className='text-slate-400 text-lg max-w-xl mx-auto'>
                Learn and practice useful poker skills with our interactive
                training tools. Improve your game and win more money.
              </p>

              <div className='mt-6'>
                <a
                  href='/#'
                  className='btn bg-blue-600 hover:bg-indigo-700 border-indigo-600 hover:border-indigo-700 text-white rounded-md'
                >
                  Try For Free
                </a>

                <p className='text-slate-400 text-sm mt-3'>
                  Free 3-day trial. Cancel with one click.
                </p>
              </div>
            </div>

            <div className='home-dashboard mt-8 z-3 wow animate__animated animate__fadeIn'>
              <img
                src='images/landing-page/images/mac.png'
                alt=''
                className='mover m-auto'
              ></img>
            </div>
          </div>

          <div className='bg-blue-600 w-8 h-16 z-2 absolute left-2 lg:bottom-28 md:bottom-36 sm:bottom-40 bottom-16'></div>
          <div className='bg-blue-600/20 w-8 h-16 z-2 absolute left-12 lg:bottom-32 md:bottom-40 sm:bottom-44 bottom-20'></div>

          <div className='bg-blue-600/20 w-8 h-16 z-2 absolute right-12 xl:bottom-[420px] lg:bottom-[315px] md:bottom-[285px] sm:bottom-80 bottom-32'></div>
          <div className='bg-blue-600 w-8 h-16 z-2 absolute right-2 xl:bottom-[440px] lg:bottom-[335px] md:bottom-[305px] sm:bottom-[340px] bottom-36'></div>
        </div>
      </section>
    </>
  );
};

export default LandingPageHomeSection;
