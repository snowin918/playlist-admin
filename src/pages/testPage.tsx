import React, { useState, useEffect } from 'react';
import axios from 'axios';
import baseUrl from 'utils/baseUrl';
import { parseCookies, destroyCookie } from 'nookies';
import cookie from 'js-cookie';
import { NextPage } from 'next';
import { setConfig } from 'slices/config';
import { setPoker } from 'slices/poker';
import expiredJwtCheck from 'utils/decode';
import Head from 'next/head';
import { useAppSelector, useAppDispatch } from 'store';

// this demo shows data coming from four sources:
//1) the page props from the parent _app when the person first logs in (or refreshes the page)
//2) the trainLogs data from the server before the page has loaded (in getServerSideProps)
//3) the customer data from the server after the page has loaded (in the useEffect)
//4) the redux state value for config backgroundP
//5) the URL params (loaded in the getServerSideProps)
// each method has its advantages and disadvantages

//go to http://localhost:3000/testComponent?solvetype=MTT
//customer ID will be added to URL param

interface Props {
  username: string;
  email: string;
  user: any;
  queries: any;
  trainLogs: any;
}

const TestPage: NextPage<Props> = (props) => {
  const [customerData, setCustomerData] = useState([]);
  const config = useAppSelector((state) => state.config);
  const poker = useAppSelector((state) => state.poker);
  const { game } = poker;
  const { background } = config;
  const dispatch = useAppDispatch();

  useEffect(() => {
    const fetchData = async () => {
      const logUrl = `${baseUrl}/api/customer`;
      const token = cookie.get('token');
      //console.log(token);
      const payload = {
        headers: { Authorization: token },
      };
      const result = await axios.get(logUrl, payload);
      setCustomerData(result.data);

      //conactenate the customerID to the url param called customer unless it already exists then update it
      const url = new URL(window.location.href);

      //if theres a result
      if (result.data.customer.length > 0) {
        const customerID = result.data.customer[0]._id;
        if (url.searchParams.get('customer')) {
          url.searchParams.set('customer', customerID);
        } else {
          url.searchParams.append('customer', customerID);
        }
        window.history.replaceState({}, '', url);
      }
    };

    fetchData();
    //update redux state to match the URL param for background
    const url = new URL(window.location.href);
    const background = url.searchParams.get('background');
    if (background) {
      dispatch(
        setConfig({
          background: background,
        })
      );
    }
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    const background = config.background;
    if (url.searchParams.get('background')) {
      url.searchParams.set('background', background);
    } else {
      url.searchParams.append('background', background);
    }
    window.history.replaceState({}, '', url);
  }, [config.background]);

  return (
    <>
      <Head>
        <title>
          RangeTrainer.app - {game} - The best way to improve your poker game!
        </title>
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1, shrink-to-fit=no'
        />
      </Head>
      <button
        className='w-10 h-10 rounded-full bg-black dark:bg-white hover:bg-gray-200 hover:text-white'
        onClick={() => {
          dispatch(
            setPoker({
              game: 'Cash',
            })
          );
        }}
      ></button>
      <div>{props.user.email} -- from parent page Props</div>
      <div>{background} -- from Redux state</div>
      <div>{game} -- from Redux state</div>
      <div>{JSON.stringify(props.queries)} -- from URL params</div>
      <div>{JSON.stringify(customerData)} -- from useEffect</div>
      <div>{JSON.stringify(props.trainLogs)} -- from getServerSideProps</div>
    </>
  );
};

export const getServerSideProps = async (ctx) => {
  const { token } = parseCookies(ctx);

  if (!token) {
    //get the current page and redirect to login page with the current page as a param icluding params on the params
    const redirect = ctx.resolvedUrl;

    if (redirect) {
      return {
        redirect: {
          destination: '/login?redirect=' + redirect,
          permanent: false,
        },
      };
    } else {
      return {
        redirect: {
          destination: '/login?redirect=testPage',
          permanent: false,
        },
      };
    }
  } else {
    if (expiredJwtCheck(token)) {
      cookie.remove('token');
      console.log('destroyed token');
      return {
        redirect: {
          destination: '/login?redirect=testPage',
          permanent: false,
        },
      };
    } else {
      try {
        const payload = { headers: { Authorization: token } };
        const url = `${baseUrl}/api/account`;
        const responseUser = await axios.get(url, payload);
        const user = responseUser.data;
        const logUrl = `${baseUrl}/api/trainLogs`;
        const result = await axios.get(logUrl, payload);

        return {
          props: { trainLogs: result.data, queries: ctx.query, user: user },
        };
      } catch (error) {
        console.log(error);
        destroyCookie(ctx, 'token');
        console.log('destroyed token');
        return {
          redirect: {
            destination: '/login?redirect=testPage',
            permanent: false,
          },
        };
      }
    }
  }
};

export default TestPage;
