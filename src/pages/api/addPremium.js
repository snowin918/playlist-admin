import Stripe from "stripe";
import Customer from "../../models/Customer";
import Promocode from "../../models/Promocode";
import User from "../../models/User";
import connectDb from "../../utils/connectDb";
import objectId from "../../utils/generateObject";
import { verifyToken } from "../../utils/verify";

const stripe = Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2019-11-05",
});
// var SibApiV3Sdk = require("sib-api-v3-sdk");
// var defaultClient = SibApiV3Sdk.ApiClient.instance;
// var apiKey = defaultClient.authentications["api-key"];
// apiKey.apiKey =
//   "REMOVED_SENDINBLUE_KEY899088bb3344e07604cc8028796fcea224031985da7ccd3e84d2e2f7761014cb-L5cPz7pOtm1qUvXd";

export default async (req, res) => {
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
    const options = req.body.customer;
    // 1) Verify and get user id from token
    // 2) Find cart based on user id, populate it
    await handleAddPremium(options, userId);
    // 9) Send back success (200) response
    return res.status(200).send("Subscription sucessful!");
  } catch (error) {
    return res.status(402).send(error.toString());
  }
};

//supporting functions
const handleAddPremium = async (options, userId) => {
  try {
    //GET REAL USERID and add premium
    const customer = await createCustomerOnStripe(
      { ...options.user, userId },
      options.source
    );
    var couponRes = {};

    var couponRes = await Promocode.findOne({ promoCode: options.user.coupon });

    if (!couponRes) {
      var { id, status, items, current_period_end } =
        await createSubscriptionOnStripe({
          userId,
          customer: customer.id,
          plan: options.user.plan,
          trial_from_plan: options.user.trial,
        });
    } else {
      var { id, status, items, current_period_end } =
        await createSubscriptionOnStripe({
          userId,
          customer: customer.id,
          plan: options.user.plan,
          trial_from_plan: options.user.trial,
          promotion_code: couponRes.promoId,
        });
    }

    await Customer.findOneAndDelete({ userId: userId });

    const customerDb = await new Customer({
      _id: objectId(),
      userId,
      customerId: customer.id,
      card: { brand: customer.card.brand, last4: customer.card.last4 },
      subscription: {
        id,
        status,
        plan: items.data[0].plan.id,
        current_period_end,
      },
      coupon: options.user.coupon,
    }).save();

    const addPremium = await User.findOneAndUpdate(
      { _id: userId },
      { $push: { roles: "standard" } }
    );

    // var apiInstance = new SibApiV3Sdk.ContactsApi();

    // var email = addPremium.email; // String | Email (urlencoded) of the contact
    // var updateContact = new SibApiV3Sdk.UpdateContact();

    // updateContact = {
    //   attributes: {
    //     ROLE: 1,
    //   },
    // }; // UpdateContact | Values to update a contact

    // apiInstance.updateContact(email, updateContact).then(
    //   function () {
    //     console.log("API called successfully.");
    //   },
    //   function (error) {
    //     console.error(error);
    //   }
    // );

    return customerDb;
  } catch (e) {
    throw e.toString();
  }
};

const createSubscriptionOnStripe = async ({
  customer,
  plan,
  trial_from_plan,
  promotion_code,
}) => {
  try {
    const subscription = await createSubscription({
      customer,
      plan,
      trial_from_plan,
      promotion_code,
    });
    if (subscription) {
      return subscription;
    } else {
      throw "Create Subscription On Stripe";
    }
  } catch (exception) {
    console.log("createSubscriptionOnStripe exception", exception);
    throw exception.toString();
  }
};

//should be this
const createCustomerOnStripe = async ({ userId, profile, email }, source) => {
  try {
    const { id, sources } = await createCustomer({
      email,
      source,
      metadata: profile.name,
    });
    const card = sources.data[0];
    return { card, id };
  } catch (exception) {
    console.log("createCustomerOnStripe", exception.toString());
    throw exception.toString();
  }
};

//Stripe function
const createCustomer = async (customer) =>
  await stripe.customers.create(customer);

const createSubscription = async (subscription) =>
  await stripe.subscriptions.create(subscription);
