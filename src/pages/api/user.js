import User from "../../models/User";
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
  const { _id, token, expires } = req.body;
  let user = await User.findOneAndUpdate({ _id }, { token, expires });
  //await console.log('wow', user);
  return res.status(203).send("User updated");
}
