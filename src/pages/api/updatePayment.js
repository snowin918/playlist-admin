import Stripe from "stripe";
import Customer from "../../models/Customer";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

const stripe = Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2019-11-05",
});

//main API req function

export default async (req, res) => {
  const source = req.body.stripeToken;
  try {
    connectDb();
    const user = await verifyToken(req);
    const userId = user.id;
    //console.log("USERID",userId)
    // 2) Find cart based on user id, populate it
    const subscription = await handleChangeSubscription(userId, source);

    // 9) Send back success (200) response
    return res.status(200).send("Subscription sucessful!");
  } catch (error) {
    return res.status(402).send(error.toString());
  }
};

//supporting functions

const getCustomer = async (userId) => {
  try {
    return await Customer.findOne({ userId });
  } catch (exception) {
    console.error(error);
  }
};

const handleChangeSubscription = async (userId, source) => {
  try {
    const customer = await getCustomer(userId);
    console.log("CUSTOMER ", customer.customerId);
    if (customer) {
      let sources = await updateCustomer(customer.customerId, { source });
      console.log(sources.sources.data);
      const card = sources.sources.data[0];
      let _id = customer._id;
      const customerDb = await Customer.findOneAndUpdate(
        { _id },
        {
          $set: {
            "card.object": card.id,
            "card.brand": card.brand,
            "card.last4": card.last4,
          },
        }
      );
    }
  } catch (e) {
    console.log("handleChangeSubscription API", e.toString());
    throw e.toString();
  }
};

//Stripe function

export const updateCustomer = (customerId, update) =>
  stripe.customers.update(customerId, update);
