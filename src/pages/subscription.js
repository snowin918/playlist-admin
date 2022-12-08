import React from 'react';
import { Button, Message } from 'semantic-ui-react';
import baseUrl from '../utils/baseUrl';
import { parseCookies } from 'nookies';
import cookie from 'js-cookie';
import axios from 'axios';
import PlansDom from '../components/Plan/PlansLoad';
import Script from 'next/script';
import Plans from '../components/Plan/Plans';
import Card from '../components/Plan/Card';
import { epochToHuman } from '../utils/dates';
import Invoices from '../components/Plan/Invoices';
import _ from 'underscore';
import Router from 'next/router';
import Section from 'components/dashboard/section';
import swal from 'sweetalert';

class Subscription extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      invoices: [],
      changingPlan: false,
      updatingPayment: false,
      error: '',
      disabled: true,
      plans: [],
      invoices: [],
      customers: {
        subscription: {
          status: '',
          plan: '',
          current_period_end: '',
        },
        card: {
          brand: '',
          last4: '',
        },
      },
    };

    this.handleChangeSubscription = this.handleChangeSubscription.bind(this);
    this.handleCancelSubscription = this.handleCancelSubscription.bind(this);
    this.handleUpdatePayment = this.handleUpdatePayment.bind(this);
    this.getSubscription = this.getSubscription.bind(this);
    this.renderSubscriptionStatus = this.renderSubscriptionStatus.bind(this);
    this.renderChangePlan = this.renderChangePlan.bind(this);
    this.renderUpdatePayment = this.renderUpdatePayment.bind(this);
  }

  async componentDidMount() {
    const { token } = parseCookies();
    if (!token) {
      return { customers: [] };
    }
    const payload = { headers: { Authorization: token } };
    const url = `${baseUrl}/api/subscription`;
    const response = await axios.get(url, payload);
    console.log('response', response.data);

    this.setState({
      customers: response.data.customers,
      plans: response.data.plans,
      invoices: response.data.invoices,
    });
  }

  async changeSubscription(customer) {
    try {
      const url = `${baseUrl}/api/changePremiumPlan`;
      const token = cookie.get('token');
      const payload = { customer };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);
    } catch (error) {
      this.setState({ changingPlan: false });
      console.error(error);
    } finally {
      this.setState({ changingPlan: false });

      Router.reload();
    }
  }

  async cancelSubscription() {
    try {
      const url = `${baseUrl}/api/cancelPremium`;
      const token = cookie.get('token');
      const userId = this.props.user._id;
      const payload = { userId };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);
    } catch (error) {
      console.error(error);
    } finally {
      Router.reload();
    }
  }

  async updatePayment(stripeToken) {
    try {
      const url = `${baseUrl}/api/updatePayment`;
      const token = cookie.get('token');
      const payload = { stripeToken };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);

      Router.reload();
    } catch (error) {
      this.setState({ error: error.response.data });
    }
  }

  handleChangeSubscription(event) {
    event.preventDefault();
    if (document.querySelector('[name="plan"]:checked')) {
      const planId = document.querySelector('[name="plan"]:checked').value;
      const newPlan = _.findWhere(this.state.plans, { planId });
      if (
        confirm(
          `Are you sure? This will change your plan to the ${newPlan.label}. If you're upgrading, your card will be charged any difference in price immediately.`
        )
      ) {
        this.changeSubscription(planId);
      }
    } else {
      swal('Sorry!', 'Please select a plan.', 'error');
    }
  }

  handleCancelSubscription(event) {
    event.preventDefault();
    const subscription = this.getSubscription();

    console.log(subscription);
    if (
      (subscription.plan.planId == 'price_1HMd2PHMILE3W5qo21XZTRXC' ||
        subscription.plan.planId == 'price_1HMd2lHMILE3W5qo9eZLC15U' ||
        subscription.plan.planId == 'price_1HPUyYHMILE3W5qojFobqbUH' ||
        subscription.plan.planId == 'price_1HPUyoHMILE3W5qoK9AM6evP') &&
      subscription.status == 'trialing'
    ) {
      swal('Wait!', 'Are you really a mental math master?', 'warning', {
        buttons: {
          cancel: 'No, cancel now.',
          upgrade: {
            text: 'Upgrade my trial!',
            value: 'upgrade',
          },
        },
      }).then((value) => {
        switch (value) {
          case 'upgrade':
            swal('Gotcha!', 'Your subscription was upgraded!', 'success');

            if (
              // monthly
              subscription.plan.planId == 'price_1HPUrtHMILE3W5qoPu07zv1p'
            ) {
              this.changeSubscription('price_1JZLPcHMILE3W5qo4FexS5b7');
            }
            if (
              // SB monthly Pre
              subscription.plan.planId == 'price_1HMd2PHMILE3W5qo21XZTRXC'
            ) {
              this.changeSubscription('price_1HMd0xHMILE3W5qoLfRmK9cn');
            }

            if (
              // yearly sandbox
              subscription.plan.planId == 'price_1HMd2lHMILE3W5qo9eZLC15U'
            ) {
              this.changeSubscription('price_1HMd0xHMILE3W5qoQSAy6g09');
            }

            if (
              // yearly
              subscription.plan.planId == 'price_1HPUrtHMILE3W5qoEFJEmh6Z'
            ) {
              this.changeSubscription('price_1JZLPcHMILE3W5qoYk9x9mJm');
            }

            break;

          default:
            swal('Shoot! Alright. Thanks for trying RangeTrainer.app!');
            this.cancelSubscription();
        }
      });
    } else {
      if (
        confirm(
          `Are you sure? You\'ll have access to RangeTrainer.app until ${subscription.current_period_end}`
        )
      ) {
        this.cancelSubscription();
      }
    }
  }

  handleUpdatePayment(event) {
    event.preventDefault();
    window.stripe
      .createToken(window.card)
      .then(({ token }) => {
        this.updatePayment(token.id);
      })
      .catch((error) => {
        //Bert.alert(error.reason, 'danger');
      });
  }

  getSubscription() {
    const { customers, plans } = this.state;
    //console.log(this.props.customers);
    return {
      status: customers?.subscription?.status,
      plan: _.findWhere(plans, {
        planId: customers?.subscription?.plan,
      }) || { label: 'None' },
      current_period_end: epochToHuman(
        customers?.subscription?.current_period_end
      ),
    };
  }

  renderSubscriptionStatus() {
    const subscription = this.getSubscription();
    const message = {
      active: {
        style: 'success',
        text: (
          <p>
            Your subscription is <strong>active</strong> and{' '}
            <strong>will renew on {subscription.current_period_end}</strong>.{' '}
            <a
              className='cancel-link'
              href='#'
              onClick={this.handleCancelSubscription}
            >
              Cancel Subscription
            </a>
          </p>
        ),
      },
      cancelling: {
        style: 'warning',
        text: (
          <p>
            Your subscription{' '}
            <strong>will end on {subscription.current_period_end}</strong>.
          </p>
        ),
      },
      canceled: {
        style: 'danger',
        text: (
          <p>Your subscription ended on {subscription.current_period_end}.</p>
        ),
      },
      none: {
        style: 'info',
        text: (
          <p>
            You don't have a plan. Dang!{' '}
            <a href='/#/addPremium' onClick={this.handleSubscribe}>
              Subscribe now
            </a>
            .
          </p>
        ),
      },
      trialing: {
        style: 'success',
        text: (
          <p>
            You're trialing until {subscription.current_period_end}!{' '}
            <a
              className='cancel-link'
              href='#'
              onClick={this.handleCancelSubscription}
            >
              Cancel Subscription
            </a>
          </p>
        ),
      },
      comped: {
        style: 'comped',
        text: (
          <p>You're lucky! You have a comped account and it doesn't end!</p>
        ),
      },
      past_due: {
        style: 'danger',
        text: (
          <p>
            Your subscription is past due! Most likely a billing issue. Please
            update your payment method.
          </p>
        ),
      },
    }[subscription.status];
    return <Message>{message?.text}</Message>;
  }

  renderUpdatePayment() {
    const { customers } = this.props;
    const card = this.state.customers.card;
    return (
      <div className='UpdatePayment'>
        <div className='mt-6'>
          <Card ref={(cardForm) => (this.cardForm = cardForm)} />
        </div>
        <Button
          className='mt-2 inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
          onClick={this.handleUpdatePayment}
        >
          Update Payment
        </Button>
      </div>
    );
  }

  renderChangePlan() {
    const { customers, plans } = this.state;

    return (
      <div className='ChangePlan'>
        <Plans currentPlan={customers.subscription.plan} plans={plans} />
        <Button
          onClick={this.handleChangeSubscription}
          className='mt-4 mb-4 inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
        >
          {this.state.customers?.subscription?.status === 'cancelling'
            ? 'Resubscribe'
            : 'Change Plan'}
        </Button>
      </div>
    );
  }

  render() {
    const subscription = this.getSubscription();
    const { customer } = this.state;
    const isCancelling =
      subscription.status === 'cancelling'
        ? `until ${subscription.current_period_end}`
        : '';
    return (
      <div className='Subscription'>
        <Script src='https://js.stripe.com/v3/' />
        <PlansDom />
        <div className='mb-4'>{this.renderSubscriptionStatus()}</div>

        {this.state.error && (
          <Message error header='Oops!' content={this.state.error} />
        )}
        <div className='w-full mb-2 mt-4 lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4'>
          <Section description={<span className='text-lg'>Your Plan</span>}>
            <p>
              You're subscribed to the{' '}
              <strong>{subscription.plan.label}</strong> plan {isCancelling}
            </p>

            {this.state.customers?.subscription?.status !== 'comped' ? (
              <Button
                className='mt-4 inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                onClick={() => {
                  this.setState({ changingPlan: !this.state.changingPlan });
                }}
              >
                {this.state.changingPlan ? 'Cancel' : 'Change Plan'}
              </Button>
            ) : (
              true
            )}
          </Section>
        </div>
        {/* <p>
          NOTE: If you signed up with a discount/coupon code, your discount is
          not shown here, but will still be applied to your payments if you
          change your subscription plan.
        </p> */}
        {this.state.changingPlan ? this.renderChangePlan() : ''}
        <div className='w-full mb-2 mt-2 lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4 subscriptionPayment'>
          <Section
            description={<span className='text-lg'>Payment Method</span>}
          >
            <p>
              <strong>{this.state.customers.card.brand}</strong> ending in{' '}
              <strong>{this.state.customers.card.last4}</strong>
            </p>
            {this.state.customers.subscription.status !== 'comped' ? (
              <Button
                className='mt-4 inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                onClick={() => {
                  this.setState({
                    updatingPayment: !this.state.updatingPayment,
                  });
                }}
              >
                {this.state.updatingPayment ? 'Cancel' : 'Update Payment'}
              </Button>
            ) : (
              true
            )}
            {this.state.updatingPayment ? this.renderUpdatePayment() : ''}
          </Section>
        </div>
        <Invoices invoices={this.state.invoices} />
      </div>
    );
  }
}

export default Subscription;
