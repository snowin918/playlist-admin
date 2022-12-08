import React from 'react';
import swal from 'sweetalert';
import {
  Container,
  Form,
  Grid,
  Icon,
  Message,
  Segment,
  Button,
  Label,
} from 'semantic-ui-react';
import axios from 'axios';
import Script from 'next/script';
import { parseCookies } from 'nookies';
import baseUrl from '../utils/baseUrl';
import handleSignup from '../modules/signup';
import cookie from 'js-cookie';
import { InputWrapper } from 'components/forms/input-wrapper';
import Plans from '../components/Plan/Plans';
import Card from '../components/Plan/Card';
import { Elements, StripeProvider } from 'react-stripe-elements';
//import $ from "jquery";
import Router from 'next/router';
/**
 * Signup component is similar to signin component, but we create a new user instead.
 */
class AddPremium extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      stripe: null,
      isDisabled: true,
      loggedIn: false,
      firstname: '',
      lastname: '',
      email: '',
      password: '',
      error: '',
      redirectToReferer: false,
      optin: true,
      coupon: '',
      showCoupon: false,
      couponUsed: false,
      promoId: '',
      customers: {},
      token: '',
      _fprom_track: '',
      plans: [],
    };
  }

  async componentWillMount() {
    const statePlans = [];
    for (var i = 0; i < this.state.plan?.length; i++) {
      statePlans.push(this.props.plan[i]);
    }
    this.setState({ plans: statePlans });

    if (this.props.signupPlan) {
      //this.props.updatePlan(this.props.signupPlan);
    } else {
      //this.props.updatePlan("price_1HMd0xHMILE3W5qoQSAy6g09") // SB Pre yearly
      //this.props.updatePlan("price_1HPUrtHMILE3W5qoEFJEmh6Z");
    }

    //console.log(this.props._fprom_track)
    if (this.props.coupon) {
      this.setState({ showCoupon: true });
      this.setState({ coupon: this.props.coupon });
    }
  }

  isTrial() {
    // fix this
    if (this.props.customers != []) {
      return true;
    } else {
      return false;
    }
  }

  stateCallback(state) {
    this.setState({ isDisabled: state });
  }

  /** Update the form controls each time the user interacts with them. */
  handleChange = () => {
    this.setState({ isDisabled: false });
  };

  getUserData = () => ({
    email: this.props.user.username,
    plan: document.querySelector('[name="plan"]:checked').value,
    trial: this.isTrial(),
    profile: {
      name: {
        fullname: this.props.user.name || 'Full Name',
      },
    },
    coupon: this.state.coupon,
    promoId: this.state.promoId,
  });

  async getUserEmail() {
    if (typeof window !== 'undefined') {
      // client-side-only code
      const token = cookie.get('token');
      const payload = { headers: { Authorization: token } };
      const url = `${baseUrl}/api/account`;
      const response = await axios.get(url, payload);
      const user = response.data;
      return user.username;
    }
  }

  handleChangeCoupon(event, data) {
    const { name, value } = data;
    this.setState({ coupon: value });
  }

  async addPremium(customer) {
    try {
      this.setState({ loading: true, error: '', success: false });
      const url = `${baseUrl}/api/addPremium`;
      const token = cookie.get('token');
      customer.coupon = this.state.coupon;
      customer.promoId = this.state.promoId;
      const payload = { customer };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);
      this.setState({ success: true });
    } catch (e) {
      this.setState({ loading: false, success: false, error: e.response.data });
      console.error(e);
    } finally {
      Router.push('/train');
    }
  }

  async handleDelete(_id) {
    Router.reload();
  }

  async updateDiscountPrice() {
    let coupon = this.state.coupon;
    const token = cookie.get('token');
    const payload = {
      params: { coupon },
      headers: { Authorization: token },
    };
    const url = `${baseUrl}/api/coupon`;
    const couponResponse = await axios.get(url, payload);
    //get the code discount
    const couponCreatedISO = new Date(couponResponse.data.createdAt);
    const couponCreatedUnix = Math.round(couponCreatedISO.getTime() / 1000);
    const now = Math.round(Date.now() / 1000);
    const goLiveDate = 1608392673;

    var validCoupon = false;

    if (goLiveDate > couponCreatedUnix && couponResponse.data.active == true) {
      //if code was made in the past and its active
      validCoupon = true;
    } else if (
      //either its expired ot the active field is false
      goLiveDate < couponCreatedUnix &&
      couponResponse.data.expires > now
    ) {
      validCoupon = true;
    } else if (
      couponResponse.data.active == true &&
      couponResponse.data.expires === null
    ) {
      validCoupon = true;
    }

    if (
      validCoupon === true &&
      couponResponse.data.discount &&
      couponResponse.data.active == true &&
      couponResponse.data.discount > 0 &&
      this.state.couponUsed != true
    ) {
      const discount = 0.01 * couponResponse.data.discount;
      var statePlans = [];
      for (var i = 0; i < this.state.plans.length; i++) {
        let oldPrice = this.state.plans[i].price;
        let newPrice = parseInt(oldPrice - discount * oldPrice);
        let plan = this.state.plans[i];
        plan.price = newPrice.toFixed(2);
        statePlans.push(plan);
      }
      this.setState({ plans: statePlans });
      this.setState({ couponUsed: true });
      this.setState({ promoId: couponResponse.data.promoId });
    } else {
      swal('Sorry!', 'That is not a valid coupon code.', 'error');
      return false;
    }
  }

  submit = async () => {
    if (document.querySelector('[name="plan"]:checked')) {
      this.setState({ loading: true });
      this.setState({ disabled: true });

      if (typeof window != undefined) {
        if (this.state.coupon != '' && this.state.couponUsed == false) {
          var validCoupon = await this.updateDiscountPrice();

          if (validCoupon == false) {
            this.setState({ loading: false });
            return false;
          }
        }
        //$(".ccButton").addClass("disabled");

        window.stripe.createToken(window.card).then((token) => {
          if (document.querySelector('[name="plan"]:checked')) {
            const user = this.getUserData();
            if (token.token != undefined) {
              this.addPremium({ source: token.token.id, user });
            } else {
              Router.reload();
            }
          }
        });
      }
    } else {
      this.setState({ loading: false });
      swal('Sorry!', 'Please select a plan.', 'error');
    }
  };

  async componentDidMount() {
    handleSignup({ component: this });
    const token = cookie.get('token');
    const payload = { headers: { Authorization: token } };
    const url = `${baseUrl}/api/plan`;
    const response = await axios.get(url, payload);
    console.log(response.data);
    this.setState({ plans: response.data.plan });
  }

  render() {
    const { loading, error, success, coupon } = this.state;
    return (
      <>
        <Script src='https://js.stripe.com/v3/' />
        {!this.state.error ? (
          <Message>
            <Message.Content></Message.Content>
          </Message>
        ) : (
          <></>
        )}
        <Form
          loading={loading}
          error={Boolean(error)}
          success={success}
          onSubmit={this.submit}
        >
          {/* <Form.Input
            icon='user'
            className='hide'
            iconPosition='left'
            hidden
            name='email'
            type='email'
            defaultValue={this.getUserEmail()}
          /> */}

          <Plans plans={this.state.plans} currentPlan='' />

          <div className='mt-2' style={{ width: '100%', float: 'left' }}>
            <InputWrapper outerClassName='sm:col-span-4'>
              <StripeProvider stripe={this.state.stripe}>
                <Elements>
                  <Card
                    isDisabled={this.state.isDisabled}
                    ref={(card) => (this.card = card)}
                  />
                </Elements>
              </StripeProvider>
            </InputWrapper>
            {this.state.showCoupon && this.state.couponUsed != true ? (
              <div style={{ float: 'right', marginBottom: '1em' }}>
                <Form.Input
                  fluid
                  label='Coupon Code'
                  placeholder='Coupon Code'
                  name='coupon'
                  value={coupon}
                  className='my-4'
                  onChange={this.handleChangeCoupon.bind(this)}
                />
                <Button
                  id='applyCoupon'
                  type='button'
                  onClick={() => {
                    this.updateDiscountPrice();
                  }}
                >
                  Apply
                </Button>
              </div>
            ) : (
              true
            )}
          </div>
          {/* {!this.state.showCoupon && this.state.couponUsed != true ? (
            <Label
              color='blue'
              className='mt-4'
              style={{
                float: 'right',
                cursor: 'pointer',
                marginBottom: '1em',
              }}
              onClick={() => {
                this.setState({ showCoupon: true });
              }}
              as='a'
              tag
            >
              Apply Coupon Code
            </Label>
          ) : (
            true
          )} */}
          {this.state.loading == true ? (
            <Form.Button
              className={`disabled mt-4 inline-flex items-center rounded-md border border-transparent bg-gray-600 opacity-50 px-4 py-2 text-sm text-white shadow-sm ${
                this.state.isDisabled ? 'disabled' : ''
              }`}
              content='Submit'
              disabled
            />
          ) : (
            <Form.Button
              className={`mt-4 inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                this.state.isDisabled ? 'disabled' : ''
              }`}
              content='Submit'
            />
          )}
        </Form>
      </>
    );
  }
}

export default AddPremium;
