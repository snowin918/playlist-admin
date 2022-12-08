import User from "../../models/User";
import connectDb from "../../utils/connectDb";
import _ from "underscore";

connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "GET":
      await handleGetRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handleGetRequest(req, res) {
  const usersWithoutEmail = await User.find({ email: null });

  for (let i in usersWithoutEmail) {
    let user = usersWithoutEmail[i];
    let userObject = usersWithoutEmail[i].toObject();
    if (userObject.emails && userObject.emails.length > 0) {
      user.email = userObject.emails[0].address;
      user.name = user.username;
    }

    await user.save();
  }

  const usersWithEmail = await User.find({}).select("email");

  usersWithEmail.map((userWithEmail) => {
    userWithEmail.lower_email = userWithEmail.email.toLowerCase();
  });

  const userGroupsByEmail = _.groupBy(usersWithEmail, "lower_email");

  const usersDuplicateGroup = {};

  Object.keys(userGroupsByEmail).forEach(function (key) {
    if (userGroupsByEmail[key].length > 1)
      usersDuplicateGroup[key] = userGroupsByEmail[key];
  });

  res
    .status(200)
    .json({ success: true, usersDuplicateGroup: usersDuplicateGroup });
}
