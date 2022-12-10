import Logo from 'components/landing/logo';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { setConfig } from 'slices/config';
import { setCookie, parseCookies } from 'nookies';
import baseUrl from 'utils/baseUrl';
import { useAppSelector, useAppDispatch } from 'store';
import InferNextPropsType from 'infer-next-props-type';
import feather from 'feather-icons';
import Footer from 'components/landing/footer';

export default function Index({
  user,
  cookieProp,
}: InferNextPropsType<typeof getServerSideProps>) {
  const dispatch = useAppDispatch();
  const [navbar, setNavbar] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState(true);
  const config = useAppSelector((state) => state.config);
  const { background } = config;
  const isServer = typeof window === 'undefined';
  const WOW = !isServer ? require('wow.js') : null;
  const tinySlider = !isServer ? require('tiny-slider') : null;

  useEffect(() => {
    //get the cookie for Cookie Accepted
    const cookies = parseCookies();
    if (cookies.CookieConsent === 'true') {
      setCookieAccepted(true);
    } else {
      setCookieAccepted(false);
    }
    //get the cookie for Layout
  }, [cookieAccepted]);

  const changeBackground = () => {
    const navbarHeight: number =
      document.getElementById('topnav')?.clientHeight!;
    if (window.scrollY >= navbarHeight) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };

  const acceptedCookie = () => {
    setCookieAccepted(true);
    setCookie(null, 'CookieConsent', 'true', {
      maxAge: 30 * 24 * 60 * 60,
      path: '/',
      sameSite: 'lax',
    });
  };

  useEffect(() => {
    const slider = tinySlider.tns({
      container: '.my-slider',
      items: 1,
      slideBy: 1,
      autoplay: true,
      // mode: 'carousel',
      // controls: true,
      mouseDrag: true,
      nav: false,
      // navPosition: 'bottom',
      autoplayButtonOutput: false,
      controlsContainer: '#customize-controls',
      // prevButton: '.previous',
      // nextButton: '.next',
      speed: 600,
      loop: true,
      responsive: {
        768: {
          items: 2,
        },
      },
    });

    if (!cookieProp) {
      setCookieAccepted(false);
    }

    feather.replace();

    // changeBackground();
    //new WOW().init();

    // adding the event when scroll change background
    window.addEventListener('scroll', (ev) => {
      ev.preventDefault();
      changeBackground();
    });
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav
        id='topnav'
        className={
          'defaultscroll is-sticky x-20 ' +
          (navbar
            ? background === 'dark'
              ? 'bg-darkmode bg-[#111F3E] shadow-[0_1px_10px_1px_rgba(0,0,0,0.3)]'
              : 'bg-white shadow-[0_1px_10px_1px_rgba(0,0,0,0.3)]'
            : '')
        }
      >
        <div className='container flex items-center justify-between'>
          <Logo />

          {/* Hamburger */}
          <div
            className='menu-extras'
            onClick={() => setShowSidebar(!showSidebar)}
          >
            <div className='menu-item'>
              <div className='navbar-toggle'>
                <div className='lines'>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div id='navigation' className={showSidebar ? 'block' : 'hidden'}>
            <ul className='navigation-menu'>
              {/* <li className="has-submenu parent-parent-menu-item">
                <a href="/#">Our Mission</a>
              </li> */}
              {/* <li className="has-submenu parent-parent-menu-item">
                <a href="/#">Train</a>
              </li> */}
              {/* <li className="has-submenu parent-menu-item">
                <a href="/#">FAQ</a>
              </li> */}
              <li>
                <Link href='/login'>
                  <a className='sub-menu-item'>Login</a>
                </Link>
              </li>
              {/* Background Mode Buttons */}
              <li className='buy-butto pt-4 list-none mb-0 flex items-center'>
                {background === 'dark' && (
                  <button
                    className='w-10 h-10 rounded-full bg-white hover:bg-gray-200 hover:text-white'
                    onClick={() => {
                      dispatch(
                        setConfig({
                          background: 'light',
                        })
                      );
                    }}
                  ></button>
                )}

                {background === 'light' && (
                  <button
                    className='w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 hover:border-blue-700 text-[#082352]'
                    onClick={() => {
                      dispatch(
                        setConfig({
                          background: 'dark',
                        })
                      );
                    }}
                  ></button>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {/* Home Section */}
      <section className='relative home-wrapper items-center overflow-hidden'>
        <div className='container z-2'>
          <div className='grid grid-cols-1 md:mt-44 mt-32 text-center'>
            <div className='animate__animated animate__fadeIn'>
              <h4 className='mb-4 font-extrabold text-transparent text-6xl lg:text-8xl bg-clip-text bg-gradient-to-r from-blue-600 to-pink-600'>
                The most precise GTO solves in the industry.
              </h4>
              <p className='text-slate-400 text-lg max-w-xl mx-auto'>
                Learn and practice the most advanced GTO strategies for
                mult-table tournaments and never second guess if you made the
                right decision.
              </p>

              <div className='mt-6'>
                <Link href='/index-dashboard'>
                  <a className='relative inline-flex items-center justify-center p-4 px-5 py-3 overflow-hidden font-medium text-blue-600 transition duration-300 ease-out rounded-full shadow-xl group hover:ring-1 hover:ring-purple-500'>
                    <span className='absolute inset-0 w-full h-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-700'></span>
                    <span className='absolute bottom-0 right-0 block w-64 h-64 mb-32 mr-4 transition duration-500 origin-bottom-left transform rotate-45 translate-x-24 bg-pink-500 rounded-full opacity-30 group-hover:rotate-90 ease'></span>
                    <span className='relative text-white p-4 text-2xl'>
                      Try For Free
                    </span>
                  </a>
                </Link>
                <p className='text-slate-400 text-sm mt-3'>
                  Free 3-day trial. Cancel with one click.
                </p>
              </div>
            </div>

            <div
              className='home-dashboard mt-8 z-3 wow animate__fadeIn'
              data-wow-delay='.3s'
            >
              <img
                src='images/landing-page/images/mac.png'
                alt=''
                className='mover m-auto'
              ></img>
            </div>
          </div>

          <div className='bg-blue-600 w-8 h-12 z-2 absolute left-2 lg:bottom-28 md:bottom-36 sm:bottom-40 bottom-16'></div>
          <div className='bg-blue-600/20 w-8 h-12 z-2 absolute left-12 lg:bottom-32 md:bottom-40 sm:bottom-44 bottom-20'></div>

          <div className='bg-blue-600/20 w-8 h-12 z-2 absolute right-12 xl:bottom-[420px] lg:bottom-[315px] md:bottom-[285px] sm:bottom-80 bottom-32'></div>
          <div className='bg-blue-600 w-8 h-12 z-2 absolute right-2 xl:bottom-[440px] lg:bottom-[335px] md:bottom-[305px] sm:bottom-[340px] bottom-36'></div>
        </div>
      </section>

      {/* Brands Images Section */}
      <section className='py-6'>
        <div className='container'>
          <div className='grid md:grid-cols-6 grid-cols-2 justify-center gap-[30px]'>
            <div
              className='mx-auto py-4 wow animate__animated animate__fadeInUp'
              data-wow-delay='.1s'
            >
              <img
                src='assets/images/client/amazon.svg'
                className='h-6'
                alt='amazon image'
              />
            </div>
            <div
              className='mx-auto py-4 wow animate__animated animate__fadeInUp'
              data-wow-delay='.3s'
            >
              <img
                src='assets/images/client/google.svg'
                className='h-6'
                alt='google image'
              />
            </div>

            <div
              className='mx-auto py-4 wow animate__animated animate__fadeInUp'
              data-wow-delay='.5s'
            >
              <img
                src='assets/images/client/lenovo.svg'
                className='h-6'
                alt='lenovo image'
              />
            </div>

            <div
              className='mx-auto py-4 wow animate__animated animate__fadeInUp'
              data-wow-delay='.7s'
            >
              <img
                src='assets/images/client/paypal.svg'
                className='h-6'
                alt='paypal image'
              />
            </div>

            <div
              className='mx-auto py-4 wow animate__animated animate__fadeInUp'
              data-wow-delay='.9s'
            >
              <img
                src='assets/images/client/shopify.svg'
                className='h-6'
                alt='shopify image'
              />
            </div>

            <div
              className='mx-auto py-4 wow animate__animated animate__fadeInUp'
              data-wow-delay='1.1s'
            >
              <img
                src='assets/images/client/spotify.svg'
                className='h-6'
                alt='spotify image'
              />
            </div>
          </div>
        </div>
      </section>

      <section className='relative md:py-24 py-16 overflow-hidden'>
        {/* Key Feature Section */}
        <div className='container'>
          <div
            className='grid grid-cols-1 pb-8 text-center wow animate__animated animate__fadeInUp'
            data-wow-delay='.1s'
          >
            <h3 className='mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold'>
              Key Features
            </h3>

            <p className='text-slate-400 max-w-xl mx-auto'>
              Start working with GTO Solves that can provide everything you need
              to generate awareness, drive traffic, connect.
            </p>
          </div>

          <div className='grid md:grid-cols-12 grid-cols-1 gap-[30px] mt-8'>
            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='.1s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='monitor' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>Fully Responsive</h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='.3s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='heart' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>
                    Browser Compatibility
                  </h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='.5s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='eye' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>Retina Ready</h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='.7s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='layout' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>
                    Based On Tailwindcss 3
                  </h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='.9s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='feather' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>Feather Icons</h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='1.1s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='code' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>Built With SASS</h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='1.3s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i
                    data-feather='user-check'
                    className='h-5 w-5 rotate-45'
                  ></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>W3c Valid Code</h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='1.5s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='globe' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>
                    Browsers Compatible
                  </h4>
                </div>
              </div>
            </div>

            <div
              className='lg:col-span-4 md:col-span-6 wow animate__animated animate__fadeInUp'
              data-wow-delay='1.7s'
            >
              <div className='flex transition-all duration-500 hover:scale-105 shadow dark:shadow-gray-800 hover:shadow-md dark:hover:shadow-gray-700 ease-in-out items-center p-3 rounded-md bg-white dark:bg-slate-900'>
                <div className='flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-gradient-to-r from-transparent to-blue-600/10 text-blue-600 text-center rounded-full mr-3'>
                  <i data-feather='settings' className='h-5 w-5 rotate-45'></i>
                </div>
                <div className='flex-1'>
                  <h4 className='mb-0 text-lg font-medium'>
                    Easy to customize
                  </h4>
                </div>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-1 justify-center'>
            <div
              className='mt-6 text-center wow animate__animated animate__fadeInUp'
              data-wow-delay='.1s'
            >
              <a
                href='page-services.html'
                className='btn btn-link text-slate-400 hover:text-blue-600 after:bg-blue-600 duration-500 ease-in-out'
              >
                See More <i className='uil uil-arrow-right'></i>
              </a>
            </div>
          </div>
        </div>

        {/* About Range Trainer Pro */}
        <div className='container md:mt-24 mt-16'>
          <div
            className='grid grid-cols-1 pb-8 text-center wow animate__animated animate__fadeInUp'
            data-wow-delay='.1s'
          >
            <h3 className='mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold'>
              Why Everyone Loves RangeTrainer
            </h3>

            <p className='text-slate-400 max-w-xl mx-auto'>
              Start working with GTO Solves that can provide everything you need
              to generate awareness, drive traffic, connect.
            </p>
          </div>

          <div className='grid md:grid-cols-2 grid-cols-1 items-center mt-16 gap-[30px]'>
            <div
              className='relative wow animate__animated animate__fadeInLeft'
              data-wow-delay='.3s'
            >
              <img
                src='assets/images/saas/classic02.png'
                className='rounded-lg shadow-md dark:shadow-gray-800'
                alt=''
              />
              <div className='overflow-hidden absolute lg:h-[400px] h-[320px] lg:w-[400px] w-[320px] bg-blue-600/5 bottom-0 left-0 rotate-45 -z-1 rounded-3xl'></div>
            </div>

            <div
              className='lg:ml-8 wow animate__animated animate__fadeInRight'
              data-wow-delay='.3s'
            >
              <h4 className='mb-4 text-2xl leading-normal font-medium'>
                Great Product Analytics <br></br> With Real Problem
              </h4>
              <p className='text-slate-400'>
                Due to its widespread use as filler text for layouts,
                non-readability is of great importance: human perception is
                tuned to recognize certain patterns and repetitions in texts. If
                the distribution of letters visual impact.
              </p>
              <ul className='list-none text-slate-400 mt-4'>
                <li className='mb-1 flex'>
                  <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                  Digital Marketing Solutions for Tomorrow
                </li>
                <li className='mb-1 flex'>
                  <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                  Our Talented & Experienced Marketing Agency
                </li>
                <li className='mb-1 flex'>
                  <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                  Create your own skin to match your brand
                </li>
              </ul>

              <div className='mt-4'>
                <a
                  href='page-aboutus.html'
                  className='btn btn-link text-blue-600 hover:text-blue-600 after:bg-blue-600 duration-500 ease-in-out'
                >
                  Find Out More{' '}
                  <i className='uil uil-angle-right-b align-middle'></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* About Range Trainer Pro */}
        <div className='container md:mt-24 mt-16'>
          <div className='grid md:grid-cols-2 grid-cols-1 items-center gap-[30px]'>
            <div
              className='relative order-1 md:order-2 wow animate__animated animate__fadeInRight'
              data-wow-delay='.5s'
            >
              <img
                src='assets/images/saas/classic03.png'
                className='rounded-lg shadow-md dark:shadow-gray-800'
                alt=''
              ></img>
              <div className='overflow-hidden absolute lg:h-[400px] h-[320px] lg:w-[400px] w-[320px] bg-blue-600/5 bottom-0 right-0 rotate-45 -z-1 rounded-3xl'></div>
            </div>

            <div
              className='lg:mr-8 order-2 md:order-1 wow animate__animated animate__fadeInLeft'
              data-wow-delay='.5s'
            >
              <h4 className='mb-4 text-2xl leading-normal font-medium'>
                Get Notified About Importent Email
              </h4>
              <p className='text-slate-400'>
                Due to its widespread use as filler text for layouts,
                non-readability is of great importance: human perception is
                tuned to recognize certain patterns and repetitions in texts. If
                the distribution of letters visual impact.
              </p>
              <ul className='list-none text-slate-400 mt-4'>
                <li className='mb-1 flex'>
                  <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                  Digital Marketing Solutions for Tomorrow
                </li>
                <li className='mb-1 flex'>
                  <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                  Our Talented & Experienced Marketing Agency
                </li>
                <li className='mb-1 flex'>
                  <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                  Create your own skin to match your brand
                </li>
              </ul>

              <div className='mt-4'>
                <a
                  href='page-aboutus.html'
                  className='btn btn-link text-blue-600 hover:text-blue-600 after:bg-blue-600 duration-500 ease-in-out'
                >
                  Find Out More{' '}
                  <i className='uil uil-angle-right-b align-middle'></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className='container md:mt-24 mt-16'>
          <div
            className='grid grid-cols-1 pb-8 text-center wow animate__animated animate__fadeInUp'
            data-wow-delay='.1s'
          >
            <h3 className='mb-4 md:text-3xl md:leading-normal text-2xl leading-normal font-semibold'>
              What Our Users Say
            </h3>

            <p className='text-slate-400 max-w-xl mx-auto'>
              Start working with GTO Solves that can provide everything you need
              to generate awareness, drive traffic, connect.
            </p>
          </div>

          <div className='grid relative grid-cols-1 mt-8'>
            <div
              className='tiny-two-item wow animate__animated animate__fadeInUp my-slider'
              data-wow-delay='.3s'
            >
              <div className='tiny-slide text-center'>
                {/* <div className="customer-testi">
                  <div className="content relative rounded shadow dark:shadow-gray-800 m-2 p-6 bg-white dark:bg-slate-900">
                    <i className="mdi mdi-format-quote-open mdi-48px text-blue-600"></i>
                    <p className="text-slate-400">
                      " Thus, Lorem Ipsum has only limited suitability as a
                      visual filler for German texts. "
                    </p>
                    <ul className="list-none mb-0 text-amber-400 mt-3">
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                    </ul>
                  </div>

                  <div className="text-center mt-5">
                    <img
                      src="assets/images/client/04.jpg"
                      className="h-14 w-14 rounded-full shadow-md mx-auto"
                      alt=""
                    />
                    <h6 className="mt-2 font-semibold">Smith Vodka</h6>
                    <span className="text-slate-400 text-sm">Manager</span>
                  </div>
                </div> */}
                <div className='lg:flex p-6 lg:p-0 relative rounded-md shadow dark:shadow-gray-800 overflow-hidden m-2'>
                  <img
                    className='w-24 h-24 lg:w-48 lg:h-auto lg:rounded-none rounded-full mx-auto'
                    src='assets/images/client/04.jpg'
                    alt=''
                    width='384'
                    height='512'
                  />
                  <div className='pt-6 lg:p-6 text-center lg:text-left space-y-4'>
                    <p className='text-base text-slate-400'>
                      " It seems that only fragments of the original text remain
                      in the Lorem Ipsum texts used today. "
                    </p>
                    <div>
                      <span className='text-blue-600 block mb-1'>
                        Thomas Israel
                      </span>
                      <span className='text-slate-400 text-sm dark:text-white/60 block'>
                        Staff Engineer, Algolia
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='tiny-slide text-center'>
                {/* <div className="customer-testi">
                  <div className="content relative rounded shadow dark:shadow-gray-800 m-2 p-6 bg-white dark:bg-slate-900">
                    <i className="mdi mdi-format-quote-open mdi-48px text-blue-600"></i>
                    <p className="text-slate-400">
                      " There is now an abundance of readable dummy texts. These
                      are usually used when a text is required. "
                    </p>
                    <ul className="list-none mb-0 text-amber-400 mt-3">
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                    </ul>
                  </div>

                  <div className="text-center mt-5">
                    <img
                      src="assets/images/client/05.jpg"
                      className="h-14 w-14 rounded-full shadow-md mx-auto"
                      alt=""
                    />
                    <h6 className="mt-2 font-semibold">Cristino Murfi</h6>
                    <span className="text-slate-400 text-sm">Manager</span>
                  </div>
                </div> */}
                <div className='lg:flex p-6 lg:p-0 relative rounded-md shadow dark:shadow-gray-800 overflow-hidden m-2'>
                  <img
                    className='w-24 h-24 lg:w-48 lg:h-auto lg:rounded-none rounded-full mx-auto'
                    src='assets/images/client/05.jpg'
                    alt=''
                    width='384'
                    height='512'
                  />
                  <div className='pt-6 lg:p-6 text-center lg:text-left space-y-4'>
                    <p className='text-base text-slate-400'>
                      {' '}
                      " It seems that only fragments of the original text remain
                      in the Lorem Ipsum texts used today. "{' '}
                    </p>

                    <div>
                      <span className='text-blue-600 block mb-1'>
                        Thomas Israel
                      </span>
                      <span className='text-slate-400 text-sm dark:text-white/60 block'>
                        Staff Engineer, Algolia
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='tiny-slide text-center'>
                <div className='lg:flex p-6 lg:p-0 relative rounded-md shadow dark:shadow-gray-800 overflow-hidden m-2'>
                  <img
                    className='w-24 h-24 lg:w-48 lg:h-auto lg:rounded-none rounded-full mx-auto'
                    src='assets/images/client/05.jpg'
                    alt=''
                    width='384'
                    height='512'
                  />
                  <div className='pt-6 lg:p-6 text-center lg:text-left space-y-4'>
                    <p className='text-base text-slate-400'>
                      " It seems that only fragments of the original text remain
                      in the Lorem Ipsum texts used today. "
                    </p>
                    <div>
                      <span className='text-blue-600 block mb-1'>
                        Thomas Israel 2
                      </span>
                      <span className='text-slate-400 text-sm dark:text-white/60 block'>
                        Staff Engineer, Algolia
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='tiny-slide text-center'>
                {/* <div className="customer-testi">
                  <div className="content relative rounded shadow dark:shadow-gray-800 m-2 p-6 bg-white dark:bg-slate-900">
                    <i className="mdi mdi-format-quote-open mdi-48px text-blue-600"></i>
                    <p className="text-slate-400">
                      " According to most sources, Lorum Ipsum can be traced
                      back to a text composed by Cicero. "
                    </p>
                    <ul className="list-none mb-0 text-amber-400 mt-3">
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                      <li className="inline">
                        <i className="mdi mdi-star"></i>
                      </li>
                    </ul>
                  </div>

                  <div className="text-center mt-5">
                    <img
                      src="assets/images/client/06.jpg"
                      className="h-14 w-14 rounded-full shadow-md mx-auto"
                      alt=""
                    />
                    <h6 className="mt-2 font-semibold">Cristino Murfi</h6>
                    <span className="text-slate-400 text-sm">Manager</span>
                  </div>
                </div> */}
                <div className='lg:flex p-6 lg:p-0 relative rounded-md shadow dark:shadow-gray-800 overflow-hidden m-2'>
                  <img
                    className='w-24 h-24 lg:w-48 lg:h-auto lg:rounded-none rounded-full mx-auto'
                    src='assets/images/client/06.jpg'
                    alt=''
                    width='384'
                    height='512'
                  />
                  <div className='pt-6 lg:p-6 text-center lg:text-left space-y-4'>
                    <p className='text-base text-slate-400'>
                      {' '}
                      " It seems that only fragments of the original text remain
                      in the Lorem Ipsum texts used today. "{' '}
                    </p>

                    <div>
                      <span className='text-blue-600 block mb-1'>
                        Thomas Israel
                      </span>
                      <span className='text-slate-400 text-sm dark:text-white/60 block'>
                        Staff Engineer, Algolia
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div id='customize-controls'>
              <button
                className={
                  'previous absolute left-0 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center  shadow-[0_1px_10px_1px_rgba(100,100,111,0.2)] ' +
                  (background === 'dark' ? 'bg-[#0F172A]' : 'bg-white')
                }
              >
                <i
                  data-feather='arrow-left'
                  color={background === 'dark' ? 'text-white' : 'text-black'}
                ></i>
              </button>
              <button
                className={
                  'next absolute right-0 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full flex items-center justify-center  shadow-[0_1px_10px_1px_rgba(100,100,111,0.2)] ' +
                  (background === 'dark' ? 'bg-[#0F172A]' : 'bg-white')
                }
              >
                <i
                  data-feather='arrow-right'
                  color={background === 'dark' ? 'text-white' : 'text-black'}
                ></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className='relative md:py-24 py-16 md:pt-0 pt-0'>
        <div className='container'>
          <div
            className='grid grid-cols-1 justify-center wow animate__animated animate__fadeInUp'
            data-wow-delay='.1s'
          >
            <div className='relative z-1'>
              <div className='grid grid-cols-1 md:text-left text-center justify-center'>
                <div className='relative'>
                  <img src='assets/images/saas/home.png' alt='' />
                  <div className='absolute bottom-2/4 translate-y-2/4 right-0 left-0 text-center'>
                    <a
                      href='#!'
                      data-type='youtube'
                      data-id='yba7hPeTSjk'
                      className='lightbox h-20 w-20 rounded-full shadow-lg dark:shadow-gray-800 inline-flex items-center justify-center bg-white dark:bg-slate-900 text-blue-600'
                    >
                      <i className='mdi mdi-play inline-flex items-center justify-center text-2xl'></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className='content md:mt-8'>
                <div className='grid lg:grid-cols-12 grid-cols-1 md:text-left text-center justify-center'>
                  <div className='lg:col-start-2 lg:col-span-10'>
                    <div className='grid md:grid-cols-2 grid-cols-1 items-center'>
                      <div className='mt-8'>
                        <div className='section-title text-md-start'>
                          <h6 className='text-white/50 text-lg font-semibold'>
                            Get Free Trial
                          </h6>
                          <h3 className='md:text-3xl text-2xl md:leading-normal leading-normal font-semibold text-white mt-2'>
                            Get An Easy Start <br></br> With RangeTrainer Now
                          </h3>
                        </div>
                      </div>

                      <div className='mt-8'>
                        <div className='section-title text-md-start'>
                          <p className='text-white/50 max-w-xl mx-auto mb-2'>
                            Start working with RangeTrainer that can provide
                            everything you need to generate awareness, drive
                            traffic, connect.
                          </p>
                          <a href='' className='text-white'>
                            Read More{' '}
                            <i className='uil uil-angle-right-b align-middle'></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='-z-50 absolute bottom-0 left-0 right-0 sm:h-2/3 h-4/5 bg-gradient-to-b from-blue-500 to-blue-600'></div>
      </section>

      <section className='relative md:py-24 py-16'>
        <div className='container'>
          <div
            className='grid lg:grid-cols-12 grid-cols-1 items-center gap-[30px] wow animate__animated animate__fadeInUp'
            data-wow-delay='.1s'
          >
            <div className='lg:col-span-5'>
              <div className='lg:text-left text-center'>
                <h3 className='mb-6 md:text-3xl text-2xl md:leading-normal leading-normal font-semibold'>
                  Our Comfortable Rates
                </h3>

                <p className='text-slate-400 max-w-xl mx-auto'>
                  Start working with GTO Solves that can provide everything you
                  need to generate awareness, drive traffic, connect.
                </p>

                <div className='mt-6'>
                  <a
                    href='page-pricing.html'
                    className='btn bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700 text-white rounded-md mr-2 mt-2'
                  >
                    <i className='uil uil-master-card'></i> Subscribe Now
                  </a>
                </div>
              </div>
            </div>

            <div className='lg:col-span-7 mt-8 lg:mt-0'>
              <div className='lg:ml-8'>
                <div className='grid md:grid-cols-2 grid-cols-1 md:gap-0 gap-[30px]'>
                  <div
                    className='group border-b-[3px] dark:border-gray-700 relative shadow dark:shadow-gray-800 rounded-md md:scale-110 z-3 bg-white dark:bg-slate-900 wow animate__animated animate__fadeInUp'
                    data-wow-delay='.3s'
                  >
                    <div className='p-6 py-8'>
                      <h6 className='font-bold uppercase mb-5 text-blue-600'>
                        Starter
                      </h6>

                      <div className='flex mb-5'>
                        <span className='text-xl font-semibold'>$</span>
                        <span className='price text-4xl font-semibold mb-0'>
                          39
                        </span>
                        <span className='text-xl font-semibold self-end mb-1'>
                          /mo
                        </span>
                      </div>

                      <ul className='list-none text-slate-400'>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Full Access
                        </li>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Source Files
                        </li>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Free Appointments
                        </li>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Enhanced Security
                        </li>
                      </ul>
                      <a
                        href=''
                        className='btn bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700 text-white rounded-md mt-5'
                      >
                        Get Started
                      </a>
                    </div>
                  </div>

                  <div
                    className='group border-b-[3px] dark:border-gray-700 relative shadow dark:shadow-gray-800 rounded-md z-2 bg-gray-50 dark:bg-slate-800 wow animate__animated animate__fadeInUp'
                    data-wow-delay='.5s'
                  >
                    <div className='p-6 py-8 md:pl-10'>
                      <h6 className='font-bold uppercase mb-5 text-blue-600'>
                        Pro
                      </h6>

                      <div className='flex mb-5'>
                        <span className='text-xl font-semibold'>$</span>
                        <span className='price text-4xl font-semibold mb-0'>
                          79
                        </span>
                        <span className='text-xl font-semibold self-end mb-1'>
                          /mo
                        </span>
                      </div>

                      <ul className='list-none text-slate-400'>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Full Access
                        </li>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Source Files
                        </li>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Free Appointments
                        </li>
                        <li className='mb-1 flex'>
                          <i className='uil uil-check-circle text-blue-600 text-xl mr-2'></i>{' '}
                          Enhanced Security
                        </li>
                      </ul>
                      <a
                        href=''
                        className='btn bg-blue-600 hover:bg-blue-700 border-blue-600 hover:border-blue-700 text-white rounded-md mt-5'
                      >
                        Try it Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='container md:mt-24 mt-16'>
          <div
            className='grid md:grid-cols-12 grid-cols-1 items-center wow animate__animated animate__fadeInUp'
            data-wow-delay='.1s'
          >
            <div className='md:col-span-6'>
              <h6 className='text-blue-600 text-sm font-bold uppercase mb-2'>
                Blogs
              </h6>
              <h3 className='mb-4 md:text-3xl md:leading-normal text-2xl leading-normal font-semibold'>
                Reads Our Latest <br></br> News & Blog
              </h3>
            </div>

            <div className='md:col-span-6'>
              <p className='text-slate-400 max-w-xl'>
                Start working with RangeTrainer that can provide everything you
                need to generate awareness, drive traffic, connect.
              </p>
            </div>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 mt-8 gap-[30px]'>
            <div
              className='blog relative rounded-md shadow dark:shadow-gray-800 overflow-hidden wow animate__animated animate__fadeInUp'
              data-wow-delay='.3s'
            >
              <img src='assets/images/blog/01.jpg' alt=''></img>

              <div className='content p-6'>
                <a
                  href='blog-detail.html'
                  className='title h5 text-lg font-medium hover:text-blue-600 duration-500 ease-in-out'
                >
                  Design your apps in your own way
                </a>
                <p className='text-slate-400 mt-3'>
                  The phrasal sequence of the is now so that many campaign and
                  benefit
                </p>

                <div className='mt-4'>
                  <a
                    href='blog-detail.html'
                    className='btn btn-link font-normal hover:text-blue-600 after:bg-blue-600 duration-500 ease-in-out'
                  >
                    Read More <i className='uil uil-arrow-right'></i>
                  </a>
                </div>
              </div>
            </div>

            <div
              className='blog relative rounded-md shadow dark:shadow-gray-800 overflow-hidden wow animate__animated animate__fadeInUp'
              data-wow-delay='.5s'
            >
              <img src='assets/images/blog/02.jpg' alt=''></img>

              <div className='content p-6'>
                <a
                  href='blog-detail.html'
                  className='title h5 text-lg font-medium hover:text-blue-600 duration-500 ease-in-out'
                >
                  How apps is changing the IT world
                </a>
                <p className='text-slate-400 mt-3'>
                  The phrasal sequence of the is now so that many campaign and
                  benefit
                </p>

                <div className='mt-4'>
                  <a
                    href='blog-detail.html'
                    className='btn btn-link font-normal hover:text-blue-600 after:bg-blue-600 duration-500 ease-in-out'
                  >
                    Read More <i className='uil uil-arrow-right'></i>
                  </a>
                </div>
              </div>
            </div>

            <div
              className='blog relative rounded-md shadow dark:shadow-gray-800 overflow-hidden wow animate__animated animate__fadeInUp'
              data-wow-delay='.7s'
            >
              <img src='assets/images/blog/03.jpg' alt=''></img>

              <div className='content p-6'>
                <a
                  href='blog-detail.html'
                  className='title h5 text-lg font-medium hover:text-blue-600 duration-500 ease-in-out'
                >
                  Smartest Applications for Poker
                </a>
                <p className='text-slate-400 mt-3'>
                  The phrasal sequence of the is now so that many campaign and
                  benefit
                </p>

                <div className='mt-4'>
                  <a
                    href='blog-detail.html'
                    className='btn btn-link font-normal hover:text-blue-600 after:bg-blue-600 duration-500 ease-in-out'
                  >
                    Read More <i className='uil uil-arrow-right'></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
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
      <Footer />
    </>
  );
}

export function getServerSideProps(ctx) {
  try {
    const user = {
      name: 'Matt',
      surname: 'McEgg',
      email: 'mattmcegg@gmail.com',
      age: 32,
      residence: {
        address: '1234 Main Street',
        zipCode: '12345',
        country: {
          name: 'United States',
          isoCode: 'US',
        },
      },
    }; // retrieving data ...
    // retrieving other data ...

    const cookies = parseCookies(ctx);
    console.log(cookies.CookieConsent);

    if (cookies.CookieConsent === 'true') {
      return {
        props: {
          user,
          cookieProp: true,
        },
      };
    } else {
      return {
        props: {
          user,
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
