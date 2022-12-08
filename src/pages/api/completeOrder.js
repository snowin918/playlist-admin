import Stripe from 'stripe';
import jwt from 'jsonwebtoken';
import Cart from '../../models/Cart';
import User from '../../models/User';
import connectDb from '../../utils/connectDb';
import Product from '../../models/Product';
import Order from '../../models/Order';
import PartnerOrder from '../../models/PartnerOrder';
import baseUrl from '../../utils/baseUrl';
import ActivityFeed from '../../models/ActivityFeed';
import calculateCartTotal from '../../utils/calculateCartTotal';
import objectId from '../../utils/generateObject';
import _ from 'underscore';

const stripe = Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2019-11-05',
});
const fee = 5;
const nodemailer = require('nodemailer');

function calculateDistanceOnProducts(cartProducts) {
  let products = [];

  for (let i in cartProducts) {
    let { _id, quantity, price, product } = cartProducts[i];

    products.push({
      _id,
      quantity,
      price,
      product,
    });
  }

  const { cartTotal } = calculateCartTotal(products);
  return { cartTotal, products };
}

export default async (req, res) => {
  if (!('authorization' in req.headers)) {
    return res.status(401).send('No authorization token');
  }
  try {
    const orderUserInfo = req.body.order;
    let newOrderId;
    connectDb();

    const { userId } = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET
    );

    const cart = await Cart.findOne({ user: userId }).populate({
      path: 'products.product',
      model: 'Product',
    });
    console.log('orderUserInfo', orderUserInfo);
    console.log('CART', cart);

    const consumer = await User.findById(userId);
    const { cartTotal, products } = calculateDistanceOnProducts(cart.products);
    console.log('products', products);
    let muhOrder = await new Order({
      _id: objectId(),
      user: userId,
      email: orderUserInfo.order.email,
      total: cartTotal,
      products: products,
    }).save((err, newOrder) => {
      newOrderId = newOrder._id;
    });

    console.log('ORDER', muhOrder);

    // var partnerOrderGroups = _.groupBy(
    //   products,
    //   function (partnerOrderProduct) {
    //     return partnerOrderProduct.product.owner;
    //   }
    // );

    // for (let i in partnerOrderGroups) {
    //   let partnerOrderGroup = partnerOrderGroups[i];

    //   var compiledProducts = [];
    //   var partnerOrderQty = 0;
    //   var partnerOrderTotal = 0;

    // for (var x = 0; x < partnerOrderGroup.length; x++) {
    //   partnerOrderQty += partnerOrderGroup[x].quantity;
    //   partnerOrderTotal +=
    //     partnerOrderGroup[x].quantity * partnerOrderGroup[x].price;

    //   compiledProducts[x] = {
    //     _id: objectId(),
    //     product: partnerOrderGroup[x].product._id,
    //     quantity: partnerOrderGroup[x].quantity,
    //     price: partnerOrderGroup[x].price,
    //   };

    //   await Product.findOneAndUpdate(
    //     { _id: partnerOrderGroup[x].product._id },
    //     { $inc: { inventoryQuantity: -partnerOrderGroup[x].quantity } }
    //   );
    // }

    //const partner = await User.findById(partnerOrderGroup[0].product.owner);

    // const transfer = await stripe.transfers.create({
    //   amount: Math.floor((partnerOrderTotal * 30).toFixed(2)),
    //   currency: 'usd',
    //   destination: partner.partnerStripe,
    //   transfer_group: orderUserInfo.order.groupID,
    // });

    // let partnerOrderInfo = await new PartnerOrder({
    //   _id: objectId(),
    //   count: partnerOrderQty,
    //   total: partnerOrderTotal.toFixed(2),
    //   status: 'notdelivered',
    //   partner: partner._id,
    //   consumerID: userId,
    //   consumer: orderUserInfo.order.name,
    //   email: orderUserInfo.order.email,
    //   products: compiledProducts,
    // }).save();

    // await new ActivityFeed({
    //   _id: objectId(),
    //   user: partner._id,
    //   message:
    //     orderUserInfo.order.name +
    //     ' has placed an order for $' +
    //     partnerOrderTotal.toFixed(2) +
    //     ' containing ' +
    //     partnerOrderQty +
    //     ' products.',
    //   mediaUrl: null,
    //   userUrl: consumer.mediaUrl,
    // }).save();

    // await new ActivityFeed({
    //   _id: objectId(),
    //   user: userId,
    //   message:
    //     'You have placed an order for $' +
    //     partnerOrderTotal.toFixed(2) +
    //     ' containing ' +
    //     partnerOrderQty +
    //     ' products from ' +
    //     partner.name +
    //     '.',
    //   mediaUrl: null,
    //   userUrl: partner.mediaUrl,
    // }).save();

    // const transporter = nodemailer.createTransport({
    //   service: 'gmail',
    //   auth: {
    //     user: `${process.env.EMAIL_ADDRESS}`,
    //     pass: `${process.env.EMAIL_PASSWORD}`,
    //   },
    // });

    // const mailOptions = {
    //   from: 'support@rangetrainerpro.com',
    //   to: `${partner.username}`,
    //   subject: 'RangeTrainer.app.com - New Order!',
    //   text:
    //     'A new order was placed on RangeTrainer.app.com for one of your Ranges!\n\n' +
    //     `${baseUrl}/orderDetail?_id=${partnerOrderInfo._id}\n\n` +
    //     'Thanks for being part of the RangeTrainer.app.com marketplace!\n',
    // };

    // transporter.sendMail(mailOptions, (err, response) => {
    //   if (err) {
    //     console.error('Error: ', err);
    //   } else {
    //     return res.status(200).json('partner Email Sent');
    //   }
    // });

    // const mailOptions2 = {
    //   from: 'support@rangetrainerpro.com',
    //   to: `${orderUserInfo.order.email}`,
    //   subject: 'RangeTrainer.app.com - Order Complete!',
    //   text:
    //     'Thank you for your order! It has been sent to the partner and will arrive in less than a week.\n\n' +
    //     `${baseUrl}/account\n\n` +
    //     'Thanks for being part of the LocalDrop.org marketplace!\n',
    // };

    // transporter.sendMail(mailOptions2, (err, response) => {
    //   if (err) {
    //     console.error('Error: ', err);
    //   } else {
    //     return res.status(200).json('Customer email sent.');
    //   }
    // });
    //}

    return res.status(200).json({ message: 'Chekout Successful', newOrderId });
  } catch (error) {
    console.error(error);
    return res.status(500).send('Error processing charge');
  } finally {
    const { userId } = jwt.verify(
      req.headers.authorization,
      process.env.JWT_SECRET
    );
    const cartClear = await Cart.findOne({ user: userId });
    await Cart.findOneAndUpdate(
      { _id: cartClear._id },
      { $set: { products: [] } }
    );
  }
};
