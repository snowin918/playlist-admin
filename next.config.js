const {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} = require('next/constants');

// This uses phases as outlined here: https://nextjs.org/docs/#custom-configuration
module.exports = (phase) => {
  // when started in development mode `next dev` or `npm run dev` regardless of the value of STAGING environmental variable
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  // when `next build` or `npm run build` is used
  const isProd =
    phase === PHASE_PRODUCTION_BUILD && process.env.STAGING !== '1';
  // when `next build` or `npm run build` is used
  const isStaging = PHASE_PRODUCTION_BUILD && process.env.STAGING === '1';

  console.log(`isDev:${isDev}  isProd:${isProd}   isStaging:${isStaging}`);
  console.log('Branch', process.env.VERCEL_GIT_COMMIT_REF);

  const env = {
    MONGO_SRV: (() => {
      if (isDev)
        return 'mongodb+srv://mmdev:pirate29@cluster0.0xjlw.mongodb.net/test?retryWrites=true&w=majority';

      if (
        (isProd && process.env.VERCEL_GIT_COMMIT_REF === 'master') ||
        (isProd && process.env.VERCEL_GIT_COMMIT_REF === 'test')
      ) {
        return process.env.MONGO_SRV_PROD;
      } else {
        return 'mongodb+srv://mmdev:pirate29@cluster0.0xjlw.mongodb.net/test?retryWrites=true&w=majority';
      }
    })(),
    GIT_BRANCH: (() => {
      if (isDev) return process.env.VERCEL_GIT_COMMIT_REF;
      if (isProd) return process.env.VERCEL_GIT_COMMIT_REF;
      if (isStaging) return process.env.VERCEL_GIT_COMMIT_REF;
      return 'GIT_BRANCH:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    STRIPE_SECRET_KEY: (() => {
      if (isDev) return 'REMOVED_STRIPE_KEY8Q6ZDELYzRyx0ZRjXjD2';
      if (isProd) return process.env.STRIPE_SECRET;
      if (isStaging) return 'REMOVED_STRIPE_KEY8Q6ZDELYzRyx0ZRjXjD2';
      return 'STRIPE_SECRET_KEY:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    STRIPE_PUBLIC_KEY: (() => {
      if (isDev) return 'pk_test_b0tOqWZ4q3Qs45mtAxNZEcb5';
      if (isProd)
        return 'pk_live_42T7c2pHdfH0H9DKPZpdmDHebjdrzTuMW7LaPmxn2wWwxpnIB51DUOl2Ly9f3BpKYVVaIMywAF8Tigh6igdXqQqpT00gFVPk2Zd';
      if (isStaging) return 'pk_test_b0tOqWZ4q3Qs45mtAxNZEcb5';
      return 'STRIPE_PUBLIC_KEY:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    STRIPE_ACCOUNT: (() => {
      if (isDev) return 'ca_CtU0LD2wmbdCdfKlGPrQiPrihRJjUMZs';
      if (isProd) return 'ca_CtU0dPoxdbCwkMKQgsnFLl7ziGPETK8M';
      if (isStaging) return 'ca_CtU0LD2wmbdCdfKlGPrQiPrihRJjUMZs';
      return 'STRIPE_ACCOUNT:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    JWT_SECRET: (() => {
      if (isDev) return 'helloworld';
      if (isProd) return process.env.JWT_SECRET;
      if (isStaging) return 'helloworld';
      return 'JWT_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    EMAIL_ADDRESS: (() => {
      if (isDev) return 'support@rangetrainerpro.com';
      if (isProd) return 'support@rangetrainerpro.com';
      if (isStaging) return 'support@rangetrainerpro.com';
      return 'EMAIL_ADDRESS:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    EMAIL_PASSWORD: (() => {
      if (isDev) return 'xxxxxxx';
      if (isProd) return process.env.APP_PASS;
      if (isStaging) return 'xxxxxxx';
      return 'EMAIL_PASSWORD:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    PAYPAL_SECRET: (() => {
      if (isDev) return 'xxx';
      if (isProd) return 'xxx';
      if (isStaging) return 'xxx';
      return 'PAYPAL_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    PAYPAL_ID: (() => {
      if (isDev) return 'xxx';
      if (isProd) return 'xxx';
      if (isStaging) return 'xxx';
      return 'PAYPAL_ID:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    GOOGLE_CLIENT_ID: (() => {
      if (isDev)
        return 'REMOVED_GOOGLE_ID';
      if (isProd)
        return 'REMOVED_GOOGLE_ID';
      if (isStaging)
        return 'REMOVED_GOOGLE_ID';
      return 'GOOGLE_CLIENT_ID:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    GOOGLE_CLIENT_SECRET: (() => {
      if (isDev) return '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';
      if (isProd) return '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';
      if (isStaging) return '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';
      return 'GOOGLE_CLIENT_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    FACEBOOK_CLIENT_ID: (() => {
      if (isDev) return '795300655033749';
      if (isProd) return '795300655033749';
      if (isStaging) return '795300655033749';
      return 'FACEBOOK_APP_ID:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    FACEBOOK_CLIENT_SECRET: (() => {
      if (isDev) return 'f3ddfdcd81d2dadfcc50e4b611e66d8d';
      if (isProd) return 'f3ddfdcd81d2dadfcc50e4b611e66d8d';
      if (isStaging) return 'f3ddfdcd81d2dadfcc50e4b611e66d8d';
      return 'FACEBOOK_CLIENT_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    TWITTER_CONSUMER_KEY: (() => {
      if (isDev) return 'xx';
      if (isProd) return 'xx';
      if (isStaging) return 'xx';
      return 'TWITTER_CONSUMER_KEY:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    TWITTER_CONSUMER_SECRET: (() => {
      if (isDev) return 'xxx';
      if (isProd) return 'xxx';
      if (isStaging) return 'xxx';
      return 'TWITTER_CONSUMER_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    TAWKTO_ID: (() => {
      if (isDev) return 'xxx';
      if (isProd) return 'xxx';
      if (isStaging) return 'xxx';
      return 'TAWKTO_ID:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
  };

  //reutrn the config inside the withTM function
  // return withTM({
  //   //next config
  //   env,
  // });
  // // next.config.js object
  return {
    env,
  };
};
