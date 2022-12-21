import App from 'next/app';
import Router from 'next/router';
import Layout from 'layouts';
import { Provider } from 'react-redux';
import Head from 'next/head';
import { store, persistor } from 'store';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { PersistGate } from 'redux-persist/integration/react';

import 'css/layouts/layout-1.css';
import 'css/layouts/layout-2.css';

import 'css/animate.css';
import 'css/components/left-sidebar-1/styles-lg.css';
import 'css/components/left-sidebar-1/styles-sm.css';
import 'scss/tailwind.scss';
import 'scss/styles.scss';
import 'scss/train/train.scss';
import 'scss/stripe.scss';

import 'css/line.css';
import 'css/icons.css';

import 'css/tiny-slider.css';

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
          <PersistGate loading={null} persistor={persistor}>
            <Layout>
              <Head>
                <title>
                  RangeTrainer.app - The best way to improve your poker game!
                </title>
                <meta
                  name='viewport'
                  content='width=device-width, initial-scale=1, shrink-to-fit=no, maximum-scale=1'
                />
              </Head>
              <Component {...pageProps} />
            </Layout>
          </PersistGate>
        </Provider>
      </GoogleOAuthProvider>
    );
  }
}

export default MyApp;
