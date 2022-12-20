import cookie from 'js-cookie';
import Router from 'next/router';

export function handleLogin(token, redirect) {
  cookie.set('token', token);
  if (
    !redirect ||
    redirect === undefined ||
    redirect === null ||
    redirect === ''
  ) {
    Router.push('/dashboard');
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
      final = '/dashboard';
    }
    Router.push(final);
  }
}

export function handleSocialLogin(token, redirect) {
  cookie.set('token', token);
  console.log('REDIRECT', redirect.redirect);
  if (
    !redirect ||
    redirect === undefined ||
    redirect === null ||
    redirect === ''
  ) {
    Router.push('/dashboard');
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
      final = '/dashboard';
    }
    console.log(final);
    Router.push(final);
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
