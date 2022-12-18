import React from 'react';
import baseUrl from '../../utils/baseUrl';
import axios from 'axios';
import catchErrors from 'utils/catchErrors';
import { NextPage } from 'next';
import { useGoogleLogin } from '@react-oauth/google';
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';
import { handleSocialLogin, handleLogin } from '../../utils/auth';

import uuidv4 from 'uuid/v4';

interface Props {
  url: string;
}

const SocialAuth: NextPage<Props> = (props) => {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [disabled, setDisabled] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [loginState, setLoginState] = React.useState(false);

  async function createRipple(event) {
    //set a timer to remove the ripple after 0.5 seconds
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];

    if (ripple && !ripple.classList.contains('ripple')) {
      ripple.remove();
    }

    button.appendChild(circle);
  }

  const callGoogle: any = useGoogleLogin({
    //set loading and disabled to true and hide the button
    onSuccess: async (response) => {
      setSuccess(true);
      setError('');
      googleResponse(response, props.url);
    },
    onError: async (error) => {
      setLoading(false);
      console.log(error);
      return false;
    },
  });

  async function login() {
    //wait 200ms
    await new Promise((resolve) => setTimeout(resolve, 100));
    setLoading(true);
    setDisabled(true);
    callGoogle();
  }

  //useEffect to detect is window is in focus
  React.useEffect(() => {
    window.addEventListener('focus', () => {
      //if successful login, set loading and disabled to false and show the button

      setLoading(false);
      setDisabled(false);
    });
  }, []);

  async function googleResponse(response, url) {
    try {
      setLoading(true);
      setDisabled(true);
      setSuccess(true);
      setError('');
      const url = `${baseUrl}/api/auth/google`;
      const payload = { access_token: response.access_token };
      const result = await axios.post(url, payload);
      let redirect = props.url;

      if (redirect == '') {
        redirect = '/view';
      }
      if (loginState) {
        handleLogin(result.data, redirect);
      } else {
        handleSocialLogin(result.data, redirect);
      }
    } catch (error) {
      setLoading(false);
      setSuccess(false);
      catchErrors(error, setError);
    }
  }

  async function facebookResponse(response) {
    try {
      this.setState({ loading: true });
      this.setState({ error: '' });
      if (response.accessToken) {
        const url = `${baseUrl}/api/auth/facebook?login=${
          this.props.login ? 'true' : 'false'
        }&optin=${this.props.optin ? 'true' : 'false'}&_fprom_track=${
          this.props.login ? '' : uuidv4()
        }`;
        const payload = { access_token: response.accessToken };
        const result = await axios.post(url, payload);

        if (this.props.login) {
          handleLogin(result.data);
        } else {
          handleSocialLogin(result.data);
        }
      } else {
        this.setState({
          loading: false,
          success: false,
          error: 'Error signing up user as facebook. Please try again later',
        });
      }
    } catch (e) {
      this.setState({
        loading: false,
        success: false,
        error: e.response?.data
          ? e.response?.data
          : 'Error signing up user as facebook. Please try again later',
      });
    } finally {
      this.setState({ loading: false });
    }
  }

  return (
    <div>
      {loading && (
        <div className='w-full h-full fixed block top-0 left-0 bg-slate-600 opacity-30 z-50'>
          <span
            className='text-bold opacity-100 w-1/2 top-1/2 my-0 mx-auto block relative z-10'
            style={{ top: '50%' }}
          >
            <div className='flex justify-center items-center'>
              <div className='w-24 h-24 border-l-4 border-purple-500 rounded-full animate-spin'></div>
            </div>
          </span>
        </div>
      )}

      <>
        <p className='mb-4 font-medium text-gray-700'>Sign in with</p>
        <div className='social-auth lg:w-1/3 w-full flex'></div>
        <div className='md:w-1/2 flex'>
          <div className='w-1/3 flex mr-4'>
            <button
              onMouseDown={createRipple}
              onClick={login}
              className='w-full p-8 border-2 dark:bg-slate-900 border-slate-600 rounded-md googleButton rtpButton'
            >
              <svg
                className='inline mdi mdi-google -z-10'
                viewBox='0 0 90 92'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                style={{ height: '62px' }}
              >
                <path
                  d='M89.975 47.0031C89.975 43.9031 89.675 40.7031 89.175 37.7031H45.875V55.4031H70.675C69.675 61.1031 66.375 66.1031 61.475 69.3031L76.275 80.8031C84.975 72.7031 89.975 60.9031 89.975 47.0031Z'
                  fill='#4280EF'
                ></path>
                <path
                  d='M45.875 91.8008C58.275 91.8008 68.675 87.7008 76.275 80.7008L61.475 69.3008C57.375 72.1008 52.075 73.7008 45.875 73.7008C33.875 73.7008 23.775 65.6008 20.075 54.8008L4.875 66.5008C12.675 82.0008 28.475 91.8008 45.875 91.8008Z'
                  fill='#34A353'
                ></path>
                <path
                  d='M20.075 54.7008C18.175 49.0008 18.175 42.8008 20.075 37.1008L4.875 25.3008C-1.625 38.3008 -1.625 53.6008 4.875 66.5008L20.075 54.7008Z'
                  fill='#F6B704'
                ></path>
                <path
                  d='M45.875 18.2017C52.375 18.1017 58.775 20.6017 63.475 25.1017L76.575 11.9017C68.275 4.10174 57.275 -0.0982547 45.875 0.00174529C28.475 0.00174529 12.675 9.80175 4.875 25.3017L20.075 37.1017C23.775 26.2017 33.875 18.2017 45.875 18.2017Z'
                  fill='#E54335'
                ></path>
              </svg>
              <div>Google</div>
            </button>
          </div>
          <div className='w-1/3 flex'>
            <FacebookLogin
              appId={process.env.FACEBOOK_CLIENT_ID}
              callback={facebookResponse}
              render={(renderProps) => (
                <button
                  onMouseDown={createRipple}
                  onClick={(event) => renderProps.onClick(event)}
                  className='w-full p-8 border-2 dark:bg-slate-900 border-slate-600 rounded-md facebookButton rtpButton'
                >
                  <i
                    className='mdi mdi-facebook'
                    style={{
                      fontSize: '65px',
                      color: '#4267B2',
                      lineHeight: '1',
                    }}
                  ></i>
                  <div>Facebook</div>
                </button>
              )}
            />
          </div>
        </div>
      </>

      {error && <div>{error}</div>}
    </div>
  );
};

export default SocialAuth;
