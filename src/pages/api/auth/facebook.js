import jwt from "jsonwebtoken";
import connectDb from "../../../utils/connectDb";
import { TOKEN_EXPIRE_IN } from "../../../utils/verify";
const passport = require("passport");

require("./passport")();
connectDb();

export default async (req, res) => {
  switch (req.method) {
    case "POST":
      await handlePostRequest(req, res);
      break;
    default:
      return res.status(405).send(`Method ${req.method} not allowed`);
      break;
  }
};

async function handlePostRequest(req, res) {
  try {
    //console.log(req);
    passport.authenticate(
      "facebook-token",
      { session: false, scope: ["email"] },
      function (error, user, info) {
        if (error) {
          console.log(error);
          return res.status(500).send(error);
        } else {
          if (user) {
            const loggedInDate = Date.now();
            const token = jwt.sign(
              { userId: user._id },
              process.env.JWT_SECRET,
              {
                expiresIn: TOKEN_EXPIRE_IN,
              }
            );
            user.lastLoggedIn = loggedInDate;
            user.save();

            return res.status(201).json(token);
          } else {
            console.error(error);
            res
              .status(500)
              .send(
                "Error signing up user as facebook. Please try again later"
              );
          }
        }
      }
    )(req, res, () => console.log(arguments));
  } catch (error) {
    console.error(error);
  }
}
