import PartnerOrder from "../../models/PartnerOrder";
import ActivityFeed from "../../models/ActivityFeed";
import User from "../../models/User";
import objectId from "../../utils/generateObject";
import connectDb from "../../utils/connectDb";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "PUT":
      await handlePutRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handlePutRequest(req, res) {
  const { order } = req.body;
  const partnerOrder = await PartnerOrder.findOne({ _id: order._id });
  const partner = await User.findById(partnerOrder.partner);

  await PartnerOrder.findOneAndUpdate(
    { _id: order._id },
    { $set: { status: order.status } }
  );

  await new ActivityFeed({
    _id: objectId(),
    user: partnerOrder.consumerID,
    message:
      partner.name +
      " has delivered products with " +
      partnerOrder.total.toFixed(2) +
      " $.",
    mediaUrl: null,
    userUrl: partner.mediaUrl,
  }).save();

  return res.status(203).send("Order updated");
}
