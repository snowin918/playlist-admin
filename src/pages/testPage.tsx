import React, { useState, useEffect } from 'react';
import axios from 'axios';
import baseUrl from 'utils/baseUrl';
import { parseCookies } from 'nookies';
import cookie from 'js-cookie';
import { NextPage } from 'next';
import { useAppSelector } from 'store';

// this demo shows data coming from four sources:
//1) the page props from the parent _app when the person first logs in (or refreshes the page)
//2) the trainLogs data from the server before the page has loaded (in getServerSideProps)
//3) the customer data from the server after the page has loaded (in the useEffect)
//4) the redux state value for config background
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
  const { background } = config;

  useEffect(() => {
    const fetchData = async () => {
      const logUrl = `${baseUrl}/api/customer`;
      const token = cookie.get('token');
      console.log(token);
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

  useEffect(() => {
    //get all the url params
    const url = new URL(window.location.href);
    const params = new URLSearchParams(url.search);
    for (const param of params) {
      //add them to the redux state
      //dispatch(addQuery(param[0], param[1]));
    }
  }, []);

  return (
    <>
      <div>{props.user.email} -- from parent page Props</div>
      <div>{background} -- from Redux state</div>
      <div>{JSON.stringify(props.queries)} -- from URL params</div>
      <div>{JSON.stringify(customerData)} -- from useEffect</div>
      <div>{JSON.stringify(props.trainLogs)} -- from getServerSideProps</div>
    </>
  );
};

export const getServerSideProps = async (ctx) => {
  const { token } = parseCookies(ctx);

  if (!token) {
    //redirect to login page
    const { res } = ctx;
    res.writeHead(302, { Location: '/login' });
    res.end();

    return { props: { trainLogs: [] } };
  }
  const logUrl = `${baseUrl}/api/trainLogs`;

  const payload = {
    headers: { Authorization: token },
  };
  const result = await axios.get(logUrl, payload);

  return { props: { trainLogs: result.data } };
};

export default TestPage;
