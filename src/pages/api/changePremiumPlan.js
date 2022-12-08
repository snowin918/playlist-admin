import Stripe from "stripe";
import Customer from "../../models/Customer";
import User from "../../models/User";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

const stripe = Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2019-11-05",
});

export default async (req, res) => {
  const planId = req.body.customer;
  let userId;

  try {
    connectDb();
    const user = await verifyToken(req);
    userId = user.id;
  } catch (error) {
    console.log(error);
    return res.status(403).send("Invalid token");
    return;
  }

  try {
    // 2) Find cart based on user id, populate it
    await handleChangeSubscription(userId, planId);
    // 9) Send back success (200) response
    return res.status(200).send("Subscription sucessful!");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error processing subscription");
  }
};

const getCustomer = async (userId) => {
  try {
    return await Customer.findOne({ userId });
  } catch (exception) {
    console.error(error);
  }
};

const handleChangeSubscription = async (userId, newPlan) => {
  try {
    const customer = await getCustomer(userId);
    const status = customer.subscription.status;
    const hasSubscription =
      status === "active" ||
      status === "trialing" ||
      status === "cancelling" ||
      status === "past-due";
    const _id = customer._id;
    if (hasSubscription) {
      const change = await changeSubscription(customer.subscription.id, {
        plan: newPlan,
        cancel_at_period_end: false,
        proration_behavior: "always_invoice",
      });
      const customerUpdated = await Customer.findOneAndUpdate(
        { _id },
        {
          $set: {
            "subscription.id": change.id,
            "subscription.status": change.status,
            "subscription.plan": change.plan.id,
            "subscription.current_period_end": change.current_period_end,
          },
        }
      );
    } else {
      const changeNew = await createSubscription({
        customer: customer.customerId,
        plan: newPlan,
        proration_behavior: "always_invoice",
      });
      const customerNew = await Customer.findOneAndUpdate(
        { _id },
        {
          $set: {
            "subscription.id": change.id,
            "subscription.status": change.status,
            "subscription.plan": change.plan.id,
            "subscription.current_period_end": change.current_period_end,
          },
        }
      );
    }
    if (
      newPlan == "price_1HMd0xHMILE3W5qoLfRmK9cn" ||
      newPlan == "price_1HMd0xHMILE3W5qoQSAy6g09" ||
      newPlan == "price_1HPUrtHMILE3W5qoEFJEmh6Z" ||
      newPlan == "price_1HPUrtHMILE3W5qoPu07zv1p"
    ) {
      await User.findOneAndUpdate(
        { _id: userId },
        {
          $set: {
            roles: ["user", "ranges", "premium"],
          },
        }
      );
    } else if (
      newPlan == "price_1JamNlHMILE3W5qoLcXB0Kme" || //sb
      newPlan == "price_1JJdjBHMILE3W5qoVObU3o2B" || //sb post monthly
      newPlan == "price_1JZLPcHMILE3W5qoYk9x9mJm" ||
      newPlan == "price_1JZLPcHMILE3W5qo4FexS5b7"
    ) {
      await User.findOneAndUpdate(
        { _id: userId },
        {
          $set: {
            roles: ["user", "ranges", "premium", "post"],
          },
        }
      );
    } else {
      await User.findOneAndUpdate(
        { _id: userId },
        {
          $set: {
            roles: ["user", "premium"],
          },
        }
      );
    }
  } catch (e) {
    console.log(e);
  }
};

export const createSubscription = (subscription) =>
  stripe.subscriptions.create(subscription);

export const updateCustomer = (customerId, update) =>
  stripe.customers.update(customerId, update);

export const changeSubscription = (subscriptionId, update) =>
  stripe.subscriptions.update(subscriptionId, update);
