import cookie from 'js-cookie';
import Router from 'next/router';
import { isValidPathCheck } from './whiltelist';

export function handleLogin(token, redirect, isProductLinkCheck = false) {
  cookie.set('token', token);
  if (!redirect) {
    redirect = '/view';
  }

  if (!isValidPathCheck(redirect, isProductLinkCheck)) {
    redirect = '/view';
  }

  //route push if window.document is not null
  if (typeof window !== 'undefined') {
    Router.push(redirect);
  }
}

export function handleSocialLogin(token) {
  if (typeof window !== 'undefined') {
    cookie.set('token', token);
    Router.push('/view');
  }
}

export function handleForgotPassword(token) {
  //cookie.set("token", token) //set this if you want to log them out after
  if (typeof window !== 'undefined') {
    Router.push('/');
  }
  //console.log('password reset email sent')
}

export function redirectUser(ctx, location) {
  if (ctx.req) {
    ctx.res.setHeader('Location', location);
    ctx.res.statusCode = 302;
  } else {
    if (typeof window !== 'undefined') {
      Router.push(location);
    }
  }
}

export function handleLogout() {
  if (typeof window !== 'undefined') {
    cookie.remove('token');
    window.localStorage.setItem('logout', Date.now());
    Router.push('/');
  }
}
