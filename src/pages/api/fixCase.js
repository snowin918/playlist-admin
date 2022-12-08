import jwt from "jsonwebtoken";
import connectDb from "../../utils/connectDb";
import User from "../../models/User";
connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    case "PUT":
      await handlePutRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handlePutRequest(req, res) {
  try {
    let users = await User.find();
    console.log(users.length);
    var count = 0;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email !== users[i].email.toLowerCase()) {
        var findDupe = await User.findOne({
          email: users[i].email.toLowerCase(),
        });
        if (!findDupe) {
          let newEmail = users[i].email.toLowerCase();
          console.log(users[i].email);
          console.log(newEmail);
          count++;
          // await User.findOneAndUpdate(
          //   { _id: users[i]._id },
          //   { email: newEmail }
          // );
          console.log(count);
        } else {
          console.log(users[i].email);
        }
      }
    }
    return res.status(200).json(count);
  } catch (error) {
    console.error(error);
    return res.status(403).send("Please login again");
  }
}
