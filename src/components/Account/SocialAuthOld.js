import React from 'react';
import {
  Segment,
  Icon,
  Grid,
  Button,
  Message,
  Dimmer,
  Loader,
} from 'semantic-ui-react';
import TwitterLogin from 'react-twitter-auth';
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';
import baseUrl from '../../utils/baseUrl';
import axios from 'axios';
import GoogleButton from './GoogleButton';
import { handleSocialLogin, handleLogin } from '../../utils/auth';

import uuidv4 from 'uuid/v4';

class SocialAuthOld extends React.Component {
  state = {
    loading: false,
    error: '',
    success: true,
    popup: false,
  };

  onFailure = (error) => {
    //console.log(error);
    this.setState({
      loading: false,
      success: false,
      error: JSON.stringify(error.details),
    });
  };

  async facebookResponse(response) {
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

  // async twitterResponse(response) {
  //   const result = await response.json();

  //   if (result.token) {
  //     if (this.props.login) {
  //       handleLogin(result.token);
  //     } else {
  //       handleSocialLogin(result.token);
  //     }
  //   } else {
  //     if (this.props.login) {
  //       this.setState({
  //         loading: false,
  //         success: false,
  //         error: "Invalid login attempt. Please try again.",
  //       });
  //     } else {
  //       this.setState({
  //         loading: false,
  //         success: false,
  //         error: result.error,
  //       });
  //     }
  //   }
  // }

  render() {
    const { loading, error, success } = this.state;
    return (
      <>
        {!loading && (
          <>
            {/* <div className='w-1/2 flex'>
              <FacebookLogin
                appId={process.env.FACEBOOK_CLIENT_ID}
                callback={this.facebookResponse.bind(this)}
                render={(renderProps) => (
                  <Button
                    color='facebook'
                    onClick={(event) => renderProps.onClick(event)}
                    className='w-full'
                  >
                    <Icon name='facebook' />{' '}
                    <div>
                      <i
                        className='mdi mdi-facebook'
                        style={{
                          fontSize: '62px',
                          color: '#4267B2',
                          lineHeight: '1',
                        }}
                      ></i>
                      <div>Facebook</div>
                    </div>
                  </Button>
                )}
              />
            </div> */}
            <GoogleButton />
          </>
        )}
        {error && <div>{error}</div>}

        {/* <div className="w-1/3 flex">
          <TwitterLogin
            loginUrl={`${baseUrl}/api/auth/twitter?login=${
              this.props.login ? "true" : "false"
            }&_fprom_track=${this.props.login ? "" : uuidv4()}&optin=${
              this.props.optin ? "true" : "false"
            }`}
            onFailure={this.onFailure.bind(this)}
            onSuccess={this.twitterResponse.bind(this)}
            requestTokenUrl={`${baseUrl}/api/auth/twitter?reverse=true`}
            showIcon={false}
            className={"w-full"}
          >
            <div>
              <i
                className="mdi mdi-twitter"
                style={{
                  fontSize: "62px",
                  color: "#1DA1F2",
                  lineHeight: "1",
                }}
              ></i>
              <div>Twitter</div>
            </div>
          </TwitterLogin>
        </div> */}
      </>
    );
  }
}

export default SocialAuthOld;
