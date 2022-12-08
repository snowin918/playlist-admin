import React from 'react';
import centsToDollars from '../../utils/cents-to-dollars';
import clsx from 'clsx';
import { Switch as HeadlessUISwitch } from '@headlessui/react';

const PricingTable = ({ title, price, label }) => {
  return (
    <div className='flex flex-col items-center justify-end w-full mb-8 lg:mb-0'>
      <div className='flex flex-row items-center justify-center h-16'>
        <span className='text-gray-500'>$</span>
        <span className='text-6xl text-blue-600'> {centsToDollars(price)}</span>
        <span className='text-gray-500'></span>
      </div>
      <div className='flex flex-row items-center justify-center h-16 text-base font-bold uppercase'>
        {label}
      </div>
      {/* <>
        {items.map((item, i) => (
          <div
            className="flex flex-row items-center justify-start w-full h-10"
            key={i}
          >
            <div className="shrink-0 w-8">
              <FiCheck
                className={`stroke-current stroke-2 text-base ${item.color}`}
              />
            </div>
            <div className="flex flex-col w-full">
              <div className="text-sm">{item.title}</div>
            </div>
          </div>
        ))}
      </> */}
    </div>
  );
};

class PlansList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      plan: props.currentPlan || props.planState || 'basic',
      price: null,
      billingFrequency: 'yearly',
      enable: true,
      newplan: null,
    };
  }

  componentDidMount() {
    //set plan to the deault plan, this.setState({ plan: 'price_0LuKQb2pHdfH0H9DYeVU2v9K' });
    //this.setState({ plan: 'price_0LuKQb2pHdfH0H9DYeVU2v9K' });
    this.setState({ plan: 'price_0Lv6g02pHdfH0H9DnuGMyzki' });
  }

  handlePlanChange(planId, price) {
    this.setState({ plan: planId, price: price, newplan: planId });
    //console.log('new plan: ' + planId);
    //this.props.updatePlan(planId);
    //this.props.updatePrice(price);
  }

  changeSwitch() {
    this.setState({ enabled: !this.state.enabled });
    if (this.state.billingFrequency === 'yearly') {
      this.setState({ billingFrequency: 'monthly' });
    } else {
      this.setState({ billingFrequency: 'yearly' });
    }
  }
  // renderPlan(planId) {
  //   if (typeof window !== 'undefined') {
  //     return Router.pathname !== '/signup' && planId === 'basic' ? false : true;
  //   }
  // }

  render() {
    const { plans, currentPlan } = this.props;
    const { billingFrequency, enabled } = this.state;
    return (
      <div className='w-full p-4 rounded-lg bg-white border border-gray-100 dark:bg-gray-900 dark:border-gray-800'>
        <div className='flex flex-col items-center justify-center mb-8'>
          <div className='w-full my-4'>
            <div className='flex flex-row items-center justify-center text-center space-x-2'>
              <HeadlessUISwitch
                name={'name'}
                checked={enabled}
                onChange={this.changeSwitch.bind(this)}
                className={clsx(
                  'relative inline-flex shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500',
                  enabled ? 'bg-blue-600' : 'bg-gray-200'
                )}
              >
                <span
                  aria-hidden='true'
                  className={clsx(
                    'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200',
                    enabled ? 'translate-x-5' : 'translate-x-0'
                  )}
                />
              </HeadlessUISwitch>
              <span className='text-gray-500'>
                {enabled ? 'Monthly' : 'Annually'}
              </span>
            </div>
          </div>
        </div>
        <div className='flex flex-col lg:flex'>
          {plans.map(
            ({ planId, label, price, active, planBillingFrequency }) => {
              const isCurrentPlan = currentPlan === planId;
              //console.log()
              if (active && planBillingFrequency === billingFrequency) {
                return (
                  <>
                    <label
                      className={`cursor-pointer ${
                        isCurrentPlan
                          ? 'block text-sm text-gray-700 opacity-25'
                          : 'block text-sm text-gray-700'
                      }`}
                    >
                      <div key={planId}>
                        <div className='w-full p-2'>
                          <div className='flex flex-col items-center justify-end w-full mb-8 lg:mb-0'>
                            <PricingTable price={price} label={label} />
                          </div>
                        </div>
                        <fieldset className='flex flex-row items-center justify-start space-x-2 w-full'>
                          <div
                            className='items-center justify-start space-x-2'
                            key={planId}
                          >
                            {centsToDollars(price)} - {label}
                            <input
                              type='radio'
                              name='plan'
                              id={planId}
                              value={planId}
                              checked={planId === this.state.plan}
                              disabled={isCurrentPlan}
                              onChange={() => {
                                this.handlePlanChange(planId, price);
                              }}
                              className={`mr-2 float-left ${
                                isCurrentPlan
                                  ? 'w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600'
                                  : 'w-4 h-4 text-blue-600 border-gray-300 rounded dark:border-gray-700 form-radio focus:ring-blue-500'
                              }`}
                            />
                          </div>
                        </fieldset>
                      </div>
                    </label>
                  </>
                );
              }
            }
          )}
        </div>
      </div>
    );
  }
}

export default PlansList;
