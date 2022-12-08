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
  const usersWithEmail = await User.find({}).select("email");
  usersWithEmail.map((userWithEmail) => {
    if (userWithEmail.email) {
      userWithEmail.email = userWithEmail.email.toLowerCase();
    }
  });

  const userGroupsByEmail = _.groupBy(usersWithEmail, "email");

  const usersDuplicateGroup = [];

  Object.keys(userGroupsByEmail).forEach(function (key) {
    if (userGroupsByEmail[key].length > 1)
      usersDuplicateGroup.push(userGroupsByEmail[key]);
  });

  res
    .status(200)
    .json({ success: true, usersDuplicateGroup: usersDuplicateGroup });
}
