/* eslint-disable no-console, consistent-return */

import Customer from '../../../models/Customer';
import Promocode from '../../../models/Promocode';
import User from '../../../models/User';

const customerSubscriptionUpdated = async (webhook) => {
  try {
    //console.log('webook', webhook.data.object);

    let updateDb = await Promocode.findOneAndUpdate(
      { promoId: webhook.data.object.id },
      {
        $set: {
          promoCode: webhook.data.object.code,
          promoId: webhook.data.object.id,
          discount: webhook.data.object.coupon.percent_off,
          active: webhook.data.object.active,
          expires: webhook.data.object.expires_at,
        },
      }
    );

    console.log(updateDb);
  } catch (exception) {
    console.warn(`[customerSubscriptionUpdated] ${exception}`);
  }
};

export default customerSubscriptionUpdated;
