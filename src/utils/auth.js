import cookie from 'js-cookie';
import Router from 'next/router';
import { isValidPathCheck } from './whiltelist';

export function handleLogin(token, redirect) {
  cookie.set('token', token);
  if (
    !redirect ||
    redirect === undefined ||
    redirect === null ||
    redirect === ''
  ) {
    Router.push('/view');
  } else {
    let input = redirect;
    var redirectValue = input['redirect'];
    var queryString = '';

    for (var key in input) {
      if (key !== 'redirect') {
        queryString += '&' + key + '=' + input[key];
      }
    }

    console.log(redirectValue + queryString);
    let final = redirectValue + queryString;
    if (final == 'undefined') {
      final = '/view';
    }
    Router.push(final);
  }
}

export function handleSocialLogin(token, redirect) {
  if (typeof window !== 'undefined') {
    //if redirect is null then set it to view
    if (
      !redirect ||
      redirect === undefined ||
      redirect === null ||
      redirect === ''
    ) {
      redirect = '/view';
    }
    //validate the redirect path

    cookie.set('token', token);
    Router.push(redirect);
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
