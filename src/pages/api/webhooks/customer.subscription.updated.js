/* eslint-disable no-console, consistent-return */

import Customer from "../../../models/Customer";
import User from "../../../models/User";

const customerSubscriptionUpdated = async (webhook) => {
  try {
    const customer = await Customer.findOne({
      customerId: webhook.data.object.customer,
    });
    if (customer) {
      // console.log("Customer", customer)
      // console.log("PERIOD END",webhook.data.object.current_period_end)
      // console.log("CANCEL AT END",webhook.data.object.cancel_at_period_end)
      // console.log("STATUS",webhook.data.object.status)

      if (
        webhook.data.object.plan.id == "price_0LuKPo2pHdfH0H9DZFVjtat8" || //SB Standard Yearly
        webhook.data.object.plan.id == "price_0LuKPo2pHdfH0H9DMfW94J4M" || //SB Standard monthly
        webhook.data.object.plan.id == "price_0Lv6hA2pHdfH0H9DcaAIKiZv" || //Prod Standard year
        webhook.data.object.plan.id == "price_0Lv6hA2pHdfH0H9Ddw0Ts5Kd" //prod Standard monthly
      ) {
        await User.findOneAndUpdate(
          { _id: customer.userId },
          {
            $set: {
              roles: ["user", "standard"],
            },
          }
        );
      } else if (
        webhook.data.object.plan.id == "price_0LuKQb2pHdfH0H9DYeVU2v9K" || //SB Pro yearly
        webhook.data.object.plan.id == "price_0LuKQb2pHdfH0H9DlYcLDm7e" || //SB Pro monthly
        webhook.data.object.plan.id == "price_0Lv6g02pHdfH0H9DnuGMyzki" || //Prod Pro yearly
        webhook.data.object.plan.id == "price_0Lv6g02pHdfH0H9DrlF0MjG1" // Prod Pro monthly
      ) {
        await User.findOneAndUpdate(
          { _id: customer.userId },
          {
            $set: {
              roles: ["user", "pro"],
            },
          }
        );
      } else {
        await User.findOneAndUpdate(
          { _id: customer.userId },
          {
            $set: {
              roles: ["user"],
            },
          }
        );
      }

      let customerId = customer._id;

      let updateDb = await Customer.findOneAndUpdate(
        { _id: customerId },
        {
          $set: {
            "subscription.id": webhook.data.object.id,
            "subscription.status": webhook.data.object.cancel_at_period_end
              ? "cancelling"
              : webhook.data.object.status,
            "subscription.plan": webhook.data.object.plan.id,
            "subscription.current_period_end":
              webhook.data.object.current_period_end,
          },
        }
      );
    }
  } catch (exception) {
    console.warn(`[customerSubscriptionUpdated] ${exception}`);
  }
};

export default customerSubscriptionUpdated;
