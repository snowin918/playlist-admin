import App from 'next/app';
import Router from 'next/router';
import Layout from 'layouts';
import axios from 'axios';
import Script from 'next/script';
import { Provider } from 'react-redux';
import Head from 'next/head';
import store from 'store';
//import NProgress from 'nprogress';
import { parseCookies, destroyCookie } from 'nookies';
import baseUrl from '../utils/baseUrl';
import { redirectUser } from '../utils/auth';
import { isValidPathCheck } from '../utils/whiltelist';
import { GoogleOAuthProvider } from '@react-oauth/google';
//import NoSSRwrapper from 'components/app/NoSSRwrapper';
//import {useEffect} from "react";

//import "css/main.css";
import 'css/layouts/layout-1.css';
import 'css/layouts/layout-2.css';
//import "css/layouts/e-commerce.css";
import 'css/animate.css';
import 'css/components/left-sidebar-1/styles-lg.css';
import 'css/components/left-sidebar-1/styles-sm.css';
// import 'css/components/nprogress.css';
// import 'css/components/recharts.css';
// import 'css/components/steps.css';
// import 'css/components/left-sidebar-3.css';
import 'scss/tailwind.scss';
import 'scss/styles.scss';
import 'scss/train/train.scss';
import 'scss/stripe.scss';

import 'css/line.css';
import 'css/icons.css';

import 'css/tiny-slider.css';

// import "css/landing-page/css/animate.css";
// import "css/landing-page/css/tailwind.css";
// import "css/landing-page/css/glightbox.min.css";

// Router.events.on('routeChangeStart', () => NProgress.start());
// Router.events.on('routeChangeComplete', () => NProgress.done());
// Router.events.on('routeChangeError', () => NProgress.done());

/* Basic CSS for apps built with Ionic */
//import '@ionic/react/css/normalize.css';
//import '@ionic/react/css/structure.css';
//import '@ionic/react/css/typography.css';

// /* Optional CSS utils that can be commented out */
// import '@ionic/react/css/padding.css';
// import '@ionic/react/css/float-elements.css';
// import '@ionic/react/css/text-alignment.css';
// import '@ionic/react/css/text-transformation.css';
// import '@ionic/react/css/flex-utils.css';
// import '@ionic/react/css/display.css';

//import { setupIonicReact } from '@ionic/react';

//setupIonicReact();

class MyApp extends App {
  componentDidMount() {
    window.addEventListener('storage', this.syncLogout);
  }

  syncLogout = (event) => {
    if (event.key === 'logout') {
      Router.push('/login');
    }
  };

  render() {
    const { Component, pageProps } = this.props;
    return (
      <GoogleOAuthProvider clientId={process.env.GOOGLE_CLIENT_ID}>
        <Provider store={store}>
          <Layout>
            <Head>
              <title>
                RangeTrainer.app - The best way to improve your poker game!
              </title>
              <meta
                name='viewport'
                content='width=device-width, initial-scale=1, shrink-to-fit=no'
              />
              {/* <link
                href='assets/css/line.css'
                type='text/css'
                rel='stylesheet'
              />
              <link rel='stylesheet' href='assets/css/icons.css' /> */}
            </Head>
            <Component {...pageProps} />
          </Layout>
        </Provider>
      </GoogleOAuthProvider>
    );
  }
}

export default MyApp;
