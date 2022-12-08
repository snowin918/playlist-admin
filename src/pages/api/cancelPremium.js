import Stripe from 'stripe';
import Customer from '../../models/Customer';
import connectDb from '../../utils/connectDb';
import { verifyToken } from '../../utils/verify';
const nodemailer = require('nodemailer');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2019-11-05',
});

//main API req function

export default async (req, res) => {
  let userId;
  let email;

  try {
    connectDb();
    const user = await verifyToken(req);
    userId = user.id;
    email = user.email;
  } catch (error) {
    console.log(error);
    return res.status(403).send('Invalid token');
    return;
  }

  try {
    let customer = await Customer.findOne({ userId });
    let planId = customer.subscription.id;

    // 2) Find cart based on user id, populate it
    const subscription = await handleCancelSubscription(userId, planId, email);

    // 9) Send back success (200) response
    return res.status(200).send('Subscription sucessful!');
  } catch (error) {
    console.error(error);
    return res.status(500).send('Error processing subscription');
  }
};

//supporting functions

const getCustomer = (userId) => {
  try {
    return Customer.findOne({ userId });
  } catch (exception) {
    console.error(error);
  }
};

const handleCancelSubscription = async (userId, planId, email) => {
  try {
    const customer = await getCustomer(userId);
    let response = await cancelSubscription(customer.subscription.id);
    let _id = customer._id;
    //console.log("CANCELUSER",_id)
    let customerDb = await Customer.findOneAndUpdate(
      { _id },
      {
        $set: {
          // Custom flag as Stripe returns 'active' for subscriptions that cancel at period end.
          // We'll receive a webhook from Stripe at period end with the 'canceled' status.
          // See: /imports/modules/server/stripe/webhooks/customer.subscription.deleted.js.
          'subscription.status': 'cancelling',
          'subscription.current_period_end': response.current_period_end,
        },
      }
    );

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      port: 465,
      secure: true,
      auth: {
        user: `${process.env.EMAIL_ADDRESS}`,
        pass: `${process.env.EMAIL_PASSWORD}`,
      },
    });

    const mailOptions = {
      from: 'support@rangetrainerpro.com',
      to: 'support@rangetrainerpro.com',
      subject: 'Cancellation by a RangeTrainer.app Customer',
      text: `User ${email} cancelled their account.`,
    };

    //console.log('Sending Email')

    transporter.sendMail(mailOptions, (err, response) => {
      if (err) {
        console.error('Error: ', err);
      } else {
        console.log('Response: ', response);
        return res.status(200).json('Cancel email email sent.');
      }
    });
  } catch (e) {
    console.log(e);
  }
};

export const cancelSubscription = (subscriptionId) =>
  stripe.subscriptions.update(subscriptionId, { cancel_at_period_end: true });
