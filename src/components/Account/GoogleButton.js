import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import baseUrl from '../../utils/baseUrl';
import axios from 'axios';
import { handleSocialLogin, handleLogin } from '../../utils/auth';
import catchErrors from 'utils/catchErrors';
import uuidv4 from 'uuid/v4';

function GoogleButton() {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState(true);
  const [loginState, setLoginState] = React.useState(false);
  const [optin, setOptin] = React.useState(true);

  const login = useGoogleLogin({
    onSuccess: (tokenResponse) => googleResponse(tokenResponse),
  });
  async function googleResponse(response) {
    try {
      setLoading(true);
      setError('');
      const url = `${baseUrl}/api/auth/google`;
      const payload = { access_token: response.access_token };
      const result = await axios.post(url, payload);

      if (loginState) {
        handleLogin(result.data);
      } else {
        handleSocialLogin(result.data);
      }
    } catch (error) {
      setLoading(false);
      setSuccess(false);
      catchErrors(error, setError);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className='w-1/2 flex'>
      <button onClick={() => login()} className='w-full z-10'>
        <div className='googleButton'>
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
          <div>Googls</div>
        </div>
      </button>
    </div>
  );
}

export default GoogleButton;
