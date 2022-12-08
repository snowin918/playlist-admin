import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import {
  Button,
  Form,
  Icon,
  Message,
  Segment,
  Container,
  Checkbox,
  Label,
  Tab,
} from "semantic-ui-react";
import Link from "next/link";
import axios from "axios";
import { Elements, StripeProvider } from "react-stripe-elements";
import Plans from "../../components/Plan/Plans";
import { parseCookies } from "nookies";
import Card from "../../components/Plan/Card";
import baseUrl from "../../utils/baseUrl";
import Router from "next/router";
import { handleLogin } from "../../utils/auth";
import cookie from "js-cookie";

const INITIAL_USER = {
  name: "",
  email: "",
  password: "",
};

class Signup extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      stripe: null,
      user: INITIAL_USER,
      token: null,
      disabled: true,
      isDisabled: false,
      loading: false,
      error: "",
      success: true,
      optin: true,
      coupon: "",
      showCoupon: false,
      couponUsed: false,
      promoId: "",
    };
  }

  handleChange(event, data) {
    //console.log(this.state);
    let user = this.state.user;
    const { name, value } = data;
    user[name] = value;
    this.setState({ user: user });

    if (
      this.state.user.name &&
      this.state.user.email &&
      this.state.user.password
    ) {
      this.setState({ disabled: false });
    } else {
      this.setState({ disabled: true });
    }
  }

  handleChangeOptin(e) {
    let { optin } = this.state;
    this.setState({
      optin: !optin,
    });
  }

  onSubmit = async (data) => {
    //eslint-disable-next-line
    try {
      setLoading(true);
      setError("");

      if (!token) {
        const url = `${baseUrl}/api/signup`;
        user._fprom_track = this.props._fprom_track;
        user.coupon = this.state.coupon;

        user.promoId = this.state.promoId;
        const payload = { ...user, optin };
        const response = await axios.post(url, payload);
        token = response.data;
        this.setState({ token: response.data });
      }

      handleLogin(token, this.props.redirect, true);
    } catch (e) {
      console.log(e);
      this.setState({ loading: false, success: false, error: e.response.data });
      return false;
    }
  };

  submit = (event) => {
    event.preventDefault();
    const user = this.getUserData();
    this.handleSubmit({ user });
  };

  render() {
    const { loading, error, success, disabled, coupon, errors } = this.state;
    const { name, email, password } = this.state.user;
    const panes = [
      {
        menuItem: "Credit Card",
        render: () => (
          <Tab.Pane>
            <StripeProvider stripe={this.state.stripe}>
              <Elements>
                <Card
                  isDisabled={this.state.isDisabled}
                  ref={(card) => (this.card = card)}
                />
              </Elements>
            </StripeProvider>
          </Tab.Pane>
        ),
      },
    ];
    return (
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-y-2 gap-x-2 sm:grid-cols-12">
              <InputWrapper outerClassName="sm:col-span-12">
                <Label id="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  rules={{ required: "Please enter a valid email" }}
                />
                {errors?.email?.message && (
                  <ErrorMessage>{errors.email.message}</ErrorMessage>
                )}
              </InputWrapper>

              <InputWrapper outerClassName="sm:col-span-12">
                <Label id="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  rules={{
                    required: "Please enter a password",
                    minLength: {
                      value: 4,
                      message:
                        "Your password should have at least 4 characters",
                    },
                    maxLength: {
                      value: 8,
                      message:
                        "Your password should have no more than 8 characters",
                    },
                  }}
                />
                {errors?.password?.message && (
                  <ErrorMessage>{errors.password.message}</ErrorMessage>
                )}
              </InputWrapper>

              <label className="ui checkbox">
                Terms of Service
                <InputWrapper outerClassName="sm:col-span-12">
                  <Checkbox
                    id="terms-of-service"
                    name="termsOfService"
                    rules={{
                      required: " Please agree to our terms of service",
                    }}
                  />
                  {errors?.termsOfService?.message && (
                    <ErrorMessage>{errors.termsOfService.message}</ErrorMessage>
                  )}
                </InputWrapper>
              </label>

              <InputWrapper outerClassName="sm:col-span-12">
                <Checkbox
                  id="privacy-policy"
                  name="privacyPolicy"
                  label="Privacy policy"
                  rules={{
                    required: " Please agree to our privacy policy",
                  }}
                />
                {errors?.privacyPolicy?.message && (
                  <ErrorMessage>{errors.privacyPolicy.message}</ErrorMessage>
                )}
              </InputWrapper>
            </div>
          </div>

          <div className="flex justify-start space-x-2">
            <button
              onClick={() => {
                reset();
              }}
              type="button"
              className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:border-gray-700 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex justify-center px-3 py-2 ml-3 text-sm font-medium text-white bg-blue-500 border border-transparent shadow-sm rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </div>
        </form>
      </FormProvider>
    );
  }
}

Signup.getInitialProps = async (ctx) => {
  const { _fprom_track } = parseCookies(ctx);
  const coupon = ctx.query.deal;
  let signupPlan = ctx.query.plan;
  const url = `${baseUrl}/api/plan`;
  const response = await axios.get(url);
  if (!response.data) {
    return { customers: [] };
  } else {
    if (_fprom_track) {
      response.data._fprom_track = _fprom_track;
    }
    if (coupon) {
      response.data.coupon = coupon;
    }
    if (signupPlan) {
      response.data.signupPlan = signupPlan;
    }

    response.data.redirect = ctx.query.redirect;

    console.log(response.data);
    return response.data;
  }
};

export default Signup;
