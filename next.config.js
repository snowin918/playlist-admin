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
        return 'mongodb+srv://devrtp:devrtp@rtpdev.nbhviqg.mongodb.net/?retryWrites=true&w=majority';
      if (
        (isProd && process.env.VERCEL_GIT_COMMIT_REF === 'master') ||
        (isProd && process.env.VERCEL_GIT_COMMIT_REF === 'test') ||
        (isProd && process.env.VERCEL_GIT_COMMIT_REF === 'master-br') ||
        (isProd && process.env.VERCEL_GIT_COMMIT_REF === 'test-br')
      ) {
        return 'mongodb+srv://mmdev:pirate29@cluster0.0xjlw.mongodb.net/test?retryWrites=true&w=majority';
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
      if (isDev) return 'REMOVED_STRIPE_KEY9Pv2VYBi6CFrcGkfmcIxAFNs007sPM3XPD';
      if (isProd) return process.env.STRIPE_PASS;
      if (isStaging) return 'REMOVED_STRIPE_KEY9Pv2VYBi6CFrcGkfmcIxAFNs007sPM3XPD';
      return 'STRIPE_SECRET_KEY:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    STRIPE_PUBLIC_KEY: (() => {
      if (isDev) return 'pk_test_eC8rkmGsAu7UL09xlgcXE4rw00sL3xQEQO';
      if (isProd) return 'xxxxx';
      if (isStaging) return 'pk_test_eC8rkmGsAu7UL09xlgcXE4rw00sL3xQEQO';
      return 'STRIPE_PUBLIC_KEY:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    STRIPE_ACCOUNT: (() => {
      if (isDev) return 'ca_JDCpzK4H0qKwx0p1w2yiInLFDYNKTkwy';
      if (isProd) return 'xxxxx';
      if (isStaging) return 'ca_JDCpzK4H0qKwx0p1w2yiInLFDYNKTkwy';
      return 'STRIPE_ACCOUNT:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    JWT_SECRET: (() => {
      if (isDev) return 'dev-secret';
      if (isProd) return 'stage-secret';
      if (isStaging) return 'dev-secret';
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
      if (isDev) return 'xxx';
      if (isProd) return 'xxx';
      if (isStaging) return 'xxx';
      return 'GOOGLE_CLIENT_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    FACEBOOK_CLIENT_ID: (() => {
      if (isDev) return '1558418367702023';
      if (isProd) return '1558418367702023';
      if (isStaging) return '1558418367702023';
      return 'FACEBOOK_APP_ID:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    FACEBOOK_CLIENT_SECRET: (() => {
      if (isDev) return '1e25737aaed255ac50e38631beb8e677';
      if (isProd) return '1e25737aaed255ac50e38631beb8e677';
      if (isStaging) return '1e25737aaed255ac50e38631beb8e677';
      return 'FACEBOOK_CLIENT_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
    TWITTER_CONSUMER_KEY: (() => {
      if (isDev) return 'WEyrBKohMBz8p3mvEw03BBoiE';
      if (isProd) return 'WEyrBKohMBz8p3mvEw03BBoiE';
      if (isStaging) return 'WEyrBKohMBz8p3mvEw03BBoiE';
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
      return 'TWITTER_CONSUMER_SECRET:not (isDev,isProd && !isStaging,isProd && isStaging)';
    })(),
  };

  //how to reutrn the config inside the a function
  // return withTM({
  //   env,
  // });

  return {
    env,
  };
};
