import Stripe from "stripe";
import uuidv4 from "uuid/v4";
import jwt from "jsonwebtoken";
import User from "../../models/User";
import Cart from "../../models/Cart";
import Order from "../../models/Order";
import calculateCartTotal from "../../utils/calculateCartTotal";
import connectDb from "../../utils/connectDb";
import objectId from "../../utils/generateObject";
import { verifyToken } from "../../utils/verify";

const FirstpromoterApiNode = require("firstpromoter-api-node");

const firstpromoterApiNode = new FirstpromoterApiNode({
  key: "",
  wid: "",
});

const stripe = Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2019-11-05",
});

export default async (req, res) => {
  const { paymentData, _fprom_track, discount, coupon } = req.body;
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
    const cart = await Cart.findOne({ user: userId }).populate({
      path: "products.product",
      model: "Product",
    });
    // 3) Calculate cart totals again from cart products
    const { cartTotal, stripeTotal } = calculateCartTotal(cart.products);
    // 4) Get email from payment data, see if email linked with existing Stripe customer
    const prevCustomer = await stripe.customers.list({
      email: paymentData.email,
      limit: 1,
    });
    //const isExistingCustomer = prevCustomer.data.length > 0;
    // 5) If not existing customer, create them based on their email
    let newCustomer;
    //if (!isExistingCustomer) {
    newCustomer = await stripe.customers.create({
      email: paymentData.email,
      source: paymentData.id,
    });
    //}
    const customer = newCustomer.id;
    // 6) Create charge with total, send receipt email
    const charge = await stripe.charges.create(
      {
        currency: "usd",
        amount: stripeTotal - stripeTotal * (discount * 0.01),
        receipt_email: paymentData.email,
        customer,
        description: `Checkout | ${paymentData.email} | ${paymentData.id}`,
      },
      {
        idempotency_key: uuidv4(),
      }
    );
    // 7) Add order data to database
    const orderId = objectId();
    console.log(cartTotal - cartTotal * (discount * 0.01));
    await new Order({
      _id: orderId,
      user: userId,
      email: paymentData.email,
      total: cartTotal - cartTotal * (discount * 0.01),
      products: cart.products,
    }).save();

    // 8.5)) give products to user
    //for each in cart.products

    //console.log("Products",cart.products)
    //console.log("number of produts", cart.products.length)

    for (var x = 0; x < cart.products.length; x++) {
      if (cart.products[x].product._id == "60f5ee62908ae6000829d18b") {
        const addLifetime = await User.findOneAndUpdate(
          { _id: userId },
          {
            $push: {
              roles: {
                $each: ["post", "ranges", "premium"],
              },
            },
          }
        );

        // console.log(addLifetime);
      }
      //console.log("x produts", cart.products[x].product)
      var includedPacks = cart.products[x].product.includedPacks;
      //console.log('$$$$$$$$$$$$$', cart.products[x].product.includedPacks);
      for (var p = 0; p < includedPacks.length; p++) {
        // console.log(
        //   '################',
        //   cart.products[x].product.includedPacks[p]._id
        // );
        let packData = await Range.findOne({
          _id: cart.products[x].product.includedPacks[p]._id,
        });

        let newParent = await new Range({
          _id: objectId(),
          name: cart.products[x].product.includedPacks[p].name,
          owner: paymentData.email,
          ownerId: userId,
          purchased: true,
        }).save();

        let packChildren = await Range.find({ parent: packData._id });

        for (var i = 0; i < packChildren.length; i++) {
          let newChild = await new Range({
            _id: objectId(),
            owner: paymentData.email,
            ownerId: userId,
            hands: packChildren[i].hands,
            handsWeights: packChildren[i].handsWeights,
            bbs: packChildren[i].bbs,
            seat: packChildren[i].seat,
            action: packChildren[i].action,
            villainSeat: packChildren[i].villainSeat,
            villainSeat2: packChildren[i].villainSeat2,
            parent: newParent._id,
            handed: packChildren[i].handed,
            purchased: true,
          }).save();
        }
      }
    }

    /* cart.products.map(async (product) => {

      let packData = await Range.findOne({_id: product.product.pack})
      let newParent = await new Range({
        _id: objectId(), 
        name: product.product.name, 
        owner: paymentData.email, 
        ownerId: userId
       }).save()
     
      for (var i = 0; i < packChildren.length; i++) {
        let newChild = await new Range({
          _id: objectId(),
          owner: paymentData.email, 
          ownerId: userId,
          hands: packChildren[i].hands,
          handsWeights: packChildren[i].handsWeights,
          bbs: packChildren[i].bbs,
          seat: packChildren[i].seat,
          parent: newParent._id
        }).save()

      } 
    }) */

    if (
      (coupon.startsWith("XYZ") || coupon.startsWith("123")) &&
      _fprom_track
    ) {
      const fpInit = await firstpromoterApiNode.post("track/sale", {
        email: paymentData.email,
        event_id: orderId,
        tid: _fprom_track,
        amount: 100 * (cartTotal - cartTotal * (discount * 0.01)),
      });
    } else if (coupon.startsWith("XYZ") || coupon.startsWith("123")) {
      // used LPP coupon, but no cookie, use LPP code
      const fpInit = await firstpromoterApiNode.post("track/sale", {
        email: paymentData.email,
        event_id: orderId,
        ref_id: "magic",
        amount: 100 * (cartTotal - cartTotal * (discount * 0.01)),
      });
    } else if (coupon) {
      const fpInit = await firstpromoterApiNode.post("track/sale", {
        email: paymentData.email,
        event_id: orderId,
        promo_code: coupon,
        amount: 100 * (cartTotal - cartTotal * (discount * 0.01)),
      });
    } else if (_fprom_track) {
      const fpInit = await firstpromoterApiNode.post("track/sale", {
        email: paymentData.email,
        event_id: orderId,
        tid: _fprom_track,
        amount: 100 * (cartTotal - cartTotal * (discount * 0.01)),
      });
    }

    // 9) Send back success (200) response
    return res.status(200).send("Checkout successful");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error processing charge");
  } finally {
    // 8) Clear products in cart
    const cart = await Cart.findOne({ user: userId }).populate({
      path: "products.product",
      model: "Product",
    });
    await Cart.findOneAndUpdate({ _id: cart._id }, { $set: { products: [] } });
  }
};
