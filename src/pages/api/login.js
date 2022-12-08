import connectDb from "../../utils/connectDb";
import User from "../../models/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import SHA256 from "sha256";
import { TOKEN_EXPIRE_IN, RETRY_TIMEOUT_MIN } from "../../utils/verify";

connectDb();

export default async (req, res) => {
  const { password } = req.body;
  const email = req.body.email.toLowerCase();
  try {
    // 1) check to see if a user exists with the provided email
    const user = await User.findOne({ email: email }).select(
      "+services.password.bcrypt"
    );

    if (user) {
      if (!user.lastRetryPassword) {
        user.lastRetryPassword = 0;
      }

      if (
        user.retryPasswordCount >= 3 &&
        Math.floor(Date.now() - user.lastRetryPassword) <
          RETRY_TIMEOUT_MIN * 60 * 1000
      ) {
        user.lastRetryPassword = Date.now();
        user.save();
        return res
          .status(401)
          .send(
            "Maximum number of login attempts reached. Please try again in 30 minutes."
          );
      }

      var passwordSHA = SHA256(password);
      const hash = user.services.password.bcrypt;
      const passwordsMatch = await bcrypt.compare(passwordSHA, hash);

      if (passwordsMatch) {
        const loggedInDate = Date.now();
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
          expiresIn: TOKEN_EXPIRE_IN,
        });

        user.lastLoggedIn = loggedInDate;
        user.lastRetryPassword = 0;
        user.retryPasswordCount = 0;
        await user.save();

        // 5) send that token to the client
        return res.status(200).json(token);
      } else {
        user.retryPasswordCount =
          (user.retryPasswordCount ? user.retryPasswordCount : 0) + 1;
        user.lastRetryPassword = Date.now();
        user.save();

        return res.status(401).send("Invalid login attempt. Please try again.");
      }
    } else {
      return res
        .status(401) //shoul dbe 401
        .send("Invalid login attempt. Please try again.");
      // return res
      //   .status(404)
      //   .send("Invalid login attempt. Please try again. - 404");
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send("Error logging in user.");
  }
};
