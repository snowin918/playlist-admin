import React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { setConfig } from 'slices/config';
import { useAppSelector, useAppDispatch } from 'store';
import dynamic from 'next/dynamic';

function Nav() {
  const config = useAppSelector((state) => state.config);
  const { background } = config;
  const dispatch = useAppDispatch();
  const [navbar, setNavbar] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const changeBackground = () => {
    const navbarHeight: number =
      document.getElementById('topnav')?.clientHeight!;
    if (window.scrollY >= navbarHeight) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };
  const Logo = dynamic(() => import('components/landing/logo'));
  useEffect(() => {
    // const slider = tinySlider.tns({
    //   container: ".my-slider",
    //   items: 1,
    //   slideBy: 1,
    //   autoplay: true,
    //   // mode: 'carousel',
    //   // controls: true,
    //   mouseDrag: true,
    //   nav: false,
    //   // navPosition: 'bottom',
    //   autoplayButtonOutput: false,
    //   controlsContainer: "#customize-controls",
    //   // prevButton: '.previous',
    //   // nextButton: '.next',
    //   speed: 600,
    //   loop: true,
    //   responsive: {
    //     768: {
    //       items: 2,
    //     },
    //   },
    // });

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
                <button
                  className='w-10 h-10 rounded-full bg-white hove:bg-blue-600 hover:text-white'
                  onClick={() => {
                    dispatch(
                      setConfig({
                        background: 'light',
                      })
                    );
                  }}
                ></button>

                <button
                  className='w-10 h-10 rounded-full bg-blue-700 hove:bg-blue-700 hove:border-blue-700 text-[#082352]'
                  onClick={() => {
                    dispatch(
                      setConfig({
                        background: 'dark',
                      })
                    );
                  }}
                ></button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Nav;
