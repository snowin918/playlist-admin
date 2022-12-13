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
  static async getInitialProps({ Component, ctx }) {
    const { token } = parseCookies(ctx);

    let pageProps = {};

    if (Component.getInitialProps) {
      try {
        pageProps = await Component.getInitialProps(ctx);
      } catch (e) {
        // redirect user if his session is invalid
        //console.log(e);
        destroyCookie(ctx, 'token');
        redirectUser(ctx, '/login');
        return;
      }
    }

    if (!token) {
      if (isValidPathCheck(ctx.pathname)) {
        redirectUser(ctx, '/login?redirect=' + ctx.pathname);
      }
    } else {
      try {
        const payload = { headers: { Authorization: token } };
        const url = `${baseUrl}/api/account`;
        const response = await axios.get(url, payload);
        const user = response.data;

        const isRoot = user.roles.includes('root');
        const isAdmin = user.roles.includes('admin');
        const isPro = user.roles.includes('pro');
        const isStandard = user.roles.includes('standard');
        const isPartner = user.roles.includes('partner');
        const isPastDue = user.roles.includes('pastdue');
        const dontLoginAgain =
          (user && ctx.pathname === '/login') || ctx.pathname === '/signup';
        if (dontLoginAgain) {
          redirectUser(ctx, '/train');
        }

        const isNotPermittedAll =
          !(isRoot || isAdmin) && ctx.pathname === '/allProducts';
        if (isNotPermittedAll) {
          redirectUser(ctx, '/');
        }

        const isNotPermittedAllOrders =
          !(isRoot || isAdmin) && ctx.pathname === '/allOrders';
        if (isNotPermittedAllOrders) {
          redirectUser(ctx, '/');
        }

        if (user.roles.length > 1 && ctx.pathname === '/addPremium') {
          redirectUser(ctx, '/subscription');
        }

        if (!user && ctx.pathname === '/testPage') {
          redirectUser(ctx, '/login');
        }

        const isNotPermitted3 =
          user.roles.length === 1 && ctx.pathname === '/subscription';
        if (isNotPermitted3) {
          redirectUser(ctx, '/addPremium');
        }

        // const isNotPermitted4 = isPro && ctx.pathname === "/addPremium";
        // if (isNotPermitted4) {
        //   redirectUser(ctx, "/subscription");
        // }

        const isNotPartner = !isPartner && ctx.pathname === '/partnerCreate';
        if (isNotPartner) {
          redirectUser(ctx, '/dashboard');
        }

        const landing = isStandard && ctx.pathname === '/landing';
        const landing2 = !isStandard && ctx.pathname === '/landing';
        const landing3 = !isPro && ctx.pathname === '/landing';
        const landing4 = isPro && ctx.pathname === '/landing';

        if (response.data.welcomed == false) {
          if (landing4) {
            redirectUser(ctx, '/welcomePro');
          } else if (landing) {
            redirectUser(ctx, '/welcomePro');
          } else if (landing2) {
            redirectUser(ctx, '/welcomeStandard');
          } else if (landing3) {
            redirectUser(ctx, '/welcome');
          }
        } else if (response.data.welcomed == true) {
          if (landing4) {
            redirectUser(ctx, '/train');
          } else if (landing) {
            redirectUser(ctx, '/train');
          } else if (landing2) {
            redirectUser(ctx, '/train');
          } else if (landing3) {
            redirectUser(ctx, '/train');
          }
        }

        pageProps.user = user;
      } catch (error) {
        console.error('Error getting current user', error);
        // 1) Throw out invalid token
        destroyCookie(ctx, 'token');
        // 2) Redirect to login
        redirectUser(ctx, '/login');
      }
    }
    return { pageProps };
  }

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
