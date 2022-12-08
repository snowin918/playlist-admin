import Promocode from "../../models/Promocode";
import connectDb from "../../utils/connectDb";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "POST":
      await handlePostRequest(req, res);
      break;
    case "PUT":
      await handlePutRequest(req, res);
      break;
    case "DELETE":
      await handleDeleteRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  const { coupon } = req.query;
  try {
    const couponRes = await Promocode.findOne({
      promoCode: coupon,
    });
    return res.status(200).json(couponRes);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
