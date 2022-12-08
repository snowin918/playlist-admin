/* eslint-disable no-console, consistent-return */

import Promocode from '../../../models/Promocode';

const customerSubscriptionUpdated = async (webhook) => {
  try {
    //console.log('webook id', webhook.data.object.id);
    const newPromoCode = await new Promocode({
      promoCode: webhook.data.object.code,
      promoId: webhook.data.object.id,
      discount: webhook.data.object.coupon.percent_off,
      active: webhook.data.object.active,
      expires: webhook.data.object.expires_at,
    }).save();

    console.log(newPromoCode.promoId);
  } catch (exception) {
    console.warn(`[customerSubscriptionUpdated] ${exception}`);
  }
};

export default customerSubscriptionUpdated;
