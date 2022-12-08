import cookie from 'js-cookie';
import Router from 'next/router';
import { isValidPathCheck } from './whiltelist';

export function handleLogin(token, redirect, isProductLinkCheck = false) {
  cookie.set('token', token);
  if (!redirect) {
    redirect = '/train';
  }

  if (!isValidPathCheck(redirect, isProductLinkCheck)) {
    redirect = '/train';
  }

  Router.push(redirect);
}

export function handleSocialLogin(token) {
  cookie.set('token', token);
  Router.push('/train');
}

export function handleForgotPassword(token) {
  //cookie.set("token", token) //set this if you want to log them out after
  Router.push('/');
  //console.log('password reset email sent')
}

export function redirectUser(ctx, location) {
  if (ctx.req) {
    ctx.res.setHeader('Location', location);
    ctx.res.statusCode = 302;
  } else {
    Router.push(location);
  }
}

export function handleLogout() {
  cookie.remove('token');
  window.localStorage.setItem('logout', Date.now());
  Router.push('/');
}
