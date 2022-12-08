import User from "../../models/User";
import connectDb from "../../utils/connectDb";
import SHA256 from "sha256";
import bcrypt from "bcrypt";
import { isStrongPassword } from "../../utils/passwordCheck";
import isLength from "validator/lib/isLength";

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
  const { newPassword, token } = req.body;
  if (!isLength(newPassword, { min: 6 })) {
    return res.status(422).send("Password must be at least 6 characters");
  } else if (!isStrongPassword(newPassword)) {
    return res
      .status(422)
      .send(
        "Password must be at least contain one uppercase letter, one lowercase letter and one number or one special character"
      );
  }

  let user = await User.find({
    token: token,
    expires: {
      $gt: Date.now(),
    },
  }).select("+services.password.bcrypt");
  if (user === []) {
    console.error("1. Invalid password reset attempt.");
    return res.status(403).send("Invalid password reset attempt.");
  } else if (user != null && user[0].token === token) {
    user = user[0];
    user.lastLoggedIn = Date.now();
    user.save();

    let passwordSHA = await SHA256(newPassword);
    const hash = await bcrypt.hash(passwordSHA, 10);

    await User.findOneAndUpdate(
      { _id: user._id },
      { "services.password.bcrypt": hash, token: "", expires: "" }
    );
    return res.status(201).send("Password reset complete.");
  } else {
    console.error("2. Invalid password reset attempt.");
    return res.status(401).json("Invalid password reset attempt.");
  }
}
