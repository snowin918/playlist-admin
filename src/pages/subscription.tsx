import baseUrl from '../utils/baseUrl';
import { parseCookies, destroyCookie } from 'nookies';
import cookie from 'js-cookie';
import axios from 'axios';
import PlansDom from '../components/Plan/PlansLoad';
import { NextPage } from 'next';
import Script from 'next/script';
import Plans from '../components/Plan/Plans';
import Card from '../components/Plan/Card';
import { epochToHuman } from '../utils/dates';
import expiredJwtCheck from 'utils/decode';
import Invoices from '../components/Plan/Invoices';
import _ from 'underscore';
import Router from 'next/router';
import Section from 'components/dashboard/section';
import swal from 'sweetalert';
import { useState, useEffect } from 'react';

import { Message, Button } from 'semantic-ui-react';

interface Props {
  username: string;
  email: string;
  user: any;
  queries: any;
  trainLogs: any;
}

declare global {
  interface Window {
    stripe: {
      createToken: (card: any) => Promise<any>;
    };

    card: string;
  }
}

function createRipple(event) {
  const button = event.currentTarget;

  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
  circle.classList.add('ripple');

  const ripple = button.getElementsByClassName('ripple')[0];

  if (ripple) {
    ripple.remove();
  }

  button.appendChild(circle);
}

const Subscription: NextPage<Props> = (props) => {
  const [invoices, setInvoices] = useState([]);
  const [changingPlan, setChangingPlan] = useState(false);
  const [updatingPayment, setUpdatingPayment] = useState(false);
  const [error, setError] = useState('');
  const [disabled, setDisabled] = useState(true);
  const [plans, setPlans] = useState([]);
  const [customers, setCustomers] = useState({
    subscription: {
      status: '',
      plan: '',
      current_period_end: '',
    },
    card: {
      brand: '',
      last4: '',
    },
  });

  useEffect(() => {
    const { token } = parseCookies();
    if (!token) {
      //redirect to login
      Router.push('/login');
    }
    const payload = { headers: { Authorization: token } };
    const url = `${baseUrl}/api/subscription`;
    axios.get(url, payload).then((response) => {
      setCustomers(response.data.customers);
      setPlans(response.data.plans);
      setInvoices(response.data.invoices);
    });
  }, []);

  async function changeSubscription(customer) {
    try {
      const url = `${baseUrl}/api/changePremiumPlan`;
      const token = cookie.get('token');
      const payload = { customer };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);
    } catch (error) {
      setChangingPlan(false);
      console.error(error);
    } finally {
      setChangingPlan(false);
      Router.reload();
    }
  }

  async function cancelSubscription() {
    try {
      const url = `${baseUrl}/api/cancelPremium`;
      const token = cookie.get('token');
      const userId = props.user._id;
      const payload = { userId };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);
    } catch (error) {
      console.error(error);
    } finally {
      Router.reload();
    }
  }

  async function updatePayment(stripeToken) {
    try {
      const url = `${baseUrl}/api/updatePayment`;
      const token = cookie.get('token');
      const payload = { stripeToken };
      const headers = { headers: { Authorization: token } };
      await axios.post(url, payload, headers);

      Router.reload();
    } catch (error) {
      setError(error.response.data);
    }
  }

  function handleChangeSubscription(event) {
    event.preventDefault();
    if (document.querySelector('[name="plan"]:checked')) {
      const planId = document.querySelector('[name="plan"]:checked').id;
      const newPlan = _.findWhere(plans, { planId });
      if (
        confirm(
          `Are you sure? This will change your plan to the ${newPlan.label}. If you're upgrading, your card will be charged any difference in price immediately.`
        )
      ) {
        changeSubscription(planId);
      }
    } else {
      swal('Sorry!', 'Please select a plan.', 'error');
    }
  }

  function handleCancelSubscription(event) {
    event.preventDefault();
    const subscription = getSubscription();

    console.log(subscription);
    if (
      (subscription.plan.planId == 'price_1HMd2PHMILE3W5qo21XZTRXC' ||
        subscription.plan.planId == 'price_1HMd2lHMILE3W5qo9eZLC15U' ||
        subscription.plan.planId == 'price_1HPUyYHMILE3W5qojFobqbUH' ||
        subscription.plan.planId == 'price_1HPUyoHMILE3W5qoK9AM6evP') &&
      subscription.status == 'trialing'
    ) {
      swal('Wait!', 'Are you really a GTO master?', 'warning', {
        buttons: {
          cancel: false,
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
              changeSubscription('price_1JZLPcHMILE3W5qo4FexS5b7');
            }
            if (
              // SB monthly Pre
              subscription.plan.planId == 'price_1HMd2PHMILE3W5qo21XZTRXC'
            ) {
              changeSubscription('price_1HMd0xHMILE3W5qoLfRmK9cn');
            }

            if (
              // yearly sandbox
              subscription.plan.planId == 'price_1HMd2lHMILE3W5qo9eZLC15U'
            ) {
              changeSubscription('price_1HMd0xHMILE3W5qoQSAy6g09');
            }

            if (
              // yearly
              subscription.plan.planId == 'price_1HPUrtHMILE3W5qoEFJEmh6Z'
            ) {
              changeSubscription('price_1JZLPcHMILE3W5qoYk9x9mJm');
            }

            break;

          default:
            swal('Shoot! Alright. Thanks for trying RangeTrainer.app!');
            cancelSubscription();
        }
      });
    } else {
      if (
        confirm(
          `Are you sure? You\'ll have access to RangeTrainer.app until ${subscription.current_period_end}`
        )
      ) {
        cancelSubscription();
      }
    }
  }

  function handleUpdatePayment(event) {
    event.preventDefault();
    window.stripe
      .createToken(window.card)
      .then(({ token }) => {
        updatePayment(token.id);
      })
      .catch((error) => {
        //Bert.alert(error.reason, 'danger');
      });
  }

  function getSubscription() {
    //console.log(props.customers);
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

  function renderSubscriptionStatus() {
    const subscription = getSubscription();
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
              onClick={handleCancelSubscription}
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
        text: <p>You don't have a plan. Dang!</p>,
      },
      trialing: {
        style: 'success',
        text: (
          <p>
            You're trialing until {subscription.current_period_end}!{' '}
            <a
              className='cancel-link'
              href='#'
              onClick={handleCancelSubscription}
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

  function renderUpdatePayment() {
    const card = customers.card;
    return (
      <div className='UpdatePayment'>
        <div className='mt-6'>
          <Card ref={(cardForm) => (cardForm = cardForm)} />
        </div>
        <Button
          className='mt-4 rtpButton rtpFont inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-500'
          onClick={handleUpdatePayment}
          onMouseDown={createRipple}
        >
          Update Payment
        </Button>
      </div>
    );
  }

  function renderChangePlan() {
    return (
      <div className='ChangePlan'>
        <Plans currentPlan={customers.subscription.plan} plans={plans} />
        <Button
          onClick={handleChangeSubscription}
          onMouseDown={createRipple}
          className='mt-4 rtpButton rtpFont inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-500'
        >
          {customers?.subscription?.status === 'cancelling'
            ? 'Resubscribe'
            : 'Change Plan'}
        </Button>
      </div>
    );
  }

  const subscription = getSubscription();

  const isCancelling =
    subscription.status === 'cancelling'
      ? `until ${subscription.current_period_end}`
      : '';

  return (
    <div className='p-4 Subscription'>
      <Script src='https://js.stripe.com/v3/' />
      <PlansDom />
      <div className='mb-4'>{renderSubscriptionStatus()}</div>

      {error && <Message error header='Oops!' content={error} />}
      <div className='w-full mb-2 mt-4 lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4'>
        <Section
          title='Your Plan'
          description={<span className='text-lg'>Your Plan</span>}
        >
          <p>
            You're subscribed to the <strong>{subscription.plan.label}</strong>{' '}
            plan {isCancelling}
          </p>

          {customers?.subscription?.status !== 'comped' ? (
            <button
              className='mt-4 rtpButton rtpFont inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-500'
              onClick={() => {
                setChangingPlan(!changingPlan);
              }}
              onMouseDown={createRipple}
            >
              {changingPlan ? 'Cancel' : 'Change Plan'}
            </button>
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
      {changingPlan ? renderChangePlan() : ''}
      <div className='w-full mb-2 mt-2 lg:space-x-2 space-y-2 lg:space-y-0 lg:mb-4 subscriptionPayment'>
        <Section
          title='Payment Method'
          description={<span className='text-lg'>Payment Method</span>}
        >
          <p>
            <strong>{customers.card.brand}</strong> ending in{' '}
            <strong>{customers.card.last4}</strong>
          </p>
          {customers.subscription.status !== 'comped' ? (
            <Button
              className='mt-4 rtpButton rtpFont inline-flex items-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm text-white shadow-sm hover:bg-blue-500'
              onClick={() => {
                setUpdatingPayment(!updatingPayment);
              }}
              onMouseDown={createRipple}
            >
              {updatingPayment ? 'Cancel' : 'Update Payment'}
            </Button>
          ) : (
            true
          )}
          {updatingPayment ? renderUpdatePayment() : ''}
        </Section>
      </div>
      <Invoices invoices={invoices} />
    </div>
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
          destination: '/login?redirect=subscription',
          permanent: false,
        },
      };
    }
  } else {
    //TODO this doesnt work
    if (expiredJwtCheck(token)) {
      cookie.remove('token');
      return {
        redirect: {
          destination: '/login?redirect=subscription',
          permanent: false,
        },
      };
    } else {
      try {
        const payload = { headers: { Authorization: token } };
        const url = `${baseUrl}/api/account`;
        const responseUser = await axios.get(url, payload);
        const user = responseUser.data;
        console.log('user', user);
        return {
          props: { queries: ctx.query, user: user },
        };
      } catch (error) {
        console.log(error);
        destroyCookie(ctx, 'token');
        console.log('destroyed token');
        return {
          redirect: {
            destination: '/login?redirect=subscription',
            permanent: false,
          },
        };
      }
    }
  }
};

export default Subscription;
