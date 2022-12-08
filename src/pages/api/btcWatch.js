import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";
import BitcoinAddress from "../../models/BitcoinAddress";
import objectId from "../../utils/generateObject";
import axios from "axios";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "POST":
      await handlePostRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  console.log("hit");
  try {
    const addresses = await BitcoinAddress.find();

    for (let i = 0; i < addresses.length; i++) {
      let btcAddress = addresses[i].address;
      var urlBalance =
        "https://blockchain.info/q/addressbalance/" + btcAddress + "";

      let addressData = await axios.get(urlBalance);
      let balance = addressData.data;

      await BitcoinAddress.findOneAndUpdate(
        { address: btcAddress },
        {
          $set: {
            amount: balance,
          },
        }
      );

      console.log(addressData.data);
    }

    console.log(addresses);
    return res.status(200).json({ addresses });
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}

async function handlePostRequest(req, res) {
  const { address, email } = req.body.params;

  // try {
  //   connectDb();
  //   const user = await verifyToken(req);
  //   userId = user.id;
  // } catch (error) {
  //   console.log(error);
  //   return res.status(403).send('Invalid token');
  //   return;
  // }

  try {
    //let ownerId = userId;

    let btcAddress = address;
    var urlBalance =
      "https://blockchain.info/q/addressbalance/" + btcAddress + "";

    let addressData = await axios.get(urlBalance);
    let balance = addressData.data;

    const save = await new BitcoinAddress({
      _id: objectId(),
      ownerId: email,
      address,
      open: true,
      amount: balance,
    }).save();
    console.log(save);
    return res.status(201).json(save);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
