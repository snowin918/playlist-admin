import connectDb from "../../utils/connectDb";
import User from "../../models/User";
import Cart from "../../models/Cart";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import isEmail from "validator/lib/isEmail";
import isLength from "validator/lib/isLength";
import SHA256 from "sha256";
import objectId from "../../utils/generateObject";
import { TOKEN_EXPIRE_IN } from "../../utils/verify";
import { isStrongPassword } from "../../utils/passwordCheck";

var SibApiV3Sdk = require("sib-api-v3-sdk");
var defaultClient = SibApiV3Sdk.ApiClient.instance;
var apiKey = defaultClient.authentications["api-key"];
apiKey.apiKey =
  "REMOVED_SENDINBLUE_KEY899088bb3344e07604cc8028796fcea224031985da7ccd3e84d2e2f7761014cb-L5cPz7pOtm1qUvXd";

// const FirstpromoterApiNode = require("firstpromoter-api-node");

// const firstpromoterApiNode = new FirstpromoterApiNode({
//   key: "54df04f43a8763af8c1bb42039c9c808",
//   wid: "3def14df91055edad841",
// });

connectDb();

export default async (req, res) => {
  console.log(req.body);
  //const { name, password, _fprom_track, isPrem, optin, coupon } = req.body;
  const { password, optin, termsOfService, privacyPolicy } = req.body;

  const email = req.body.email.toLowerCase();
  const username = req.body.email;

  try {
    // 1) Validate name / email / password
    if (!isLength(password, { min: 6 })) {
      return res.status(422).send("Password must be at least 6 characters");
    } else if (!isEmail(email)) {
      return res.status(422).send("Email must be valid");
    } else if (!isStrongPassword(password)) {
      return res
        .status(422)
        .send(
          "Password must be at least contain one uppercase letter, one lowercase letter and one number or one special character"
        );
    }

    // 2) Check to see if the user already exists in the db
    const user = await User.findOne({ email: email });
    console.log({ user });

    if (user) {
      return res.status(422).send(`User already exists with email ${email}`);
    }
    // 3) --if not, hash their password
    let passwordSHA = SHA256(password);
    const hash = await bcrypt.hash(passwordSHA, 10);
    // 4) create user
    const newUser = await new User({
      _id: objectId(),
      email,
      password: hash,
      username,
      "services.password.bcrypt": hash,
      optin,
    }).save();
    const ownerId = newUser._id;
    await new Cart({ _id: objectId(), user: ownerId }).save();

    //console.log(_fprom_track)
    // if (
    //   (coupon.startsWith("123") || coupon.startsWith("XYZ")) &&
    //   _fprom_track
    // ) {
    //   //uses LPP coupon but thers a cookie, use cookie
    //   const fpInit = await firstpromoterApiNode.post("track/signup", {
    //     email: email,
    //     tid: _fprom_track,
    //   });
    // } else if (coupon.startsWith("123") || coupon.startsWith("XYZ")) {
    //   // used LPP coupon, but no cookie, use LPP code
    //   const fpInit = await firstpromoterApiNode.post("track/signup", {
    //     email: email,
    //     ref_id: "learnpropoker14",
    //   });
    // } else if (coupon && process.env.NODE_ENV === "production") {
    //   //used coupon, use it
    //   const fpInit = await firstpromoterApiNode.post("track/signup", {
    //     email: email,
    //     promo_code: coupon,
    //   });
    // } else if (_fprom_track && process.env.NODE_ENV === "production") {
    //   //no coupon, cookie, use the cookie
    //   const fpInit = await firstpromoterApiNode.post("track/signup", {
    //     email: email,
    //     tid: _fprom_track,
    //   });
    // }

    // if (optin) {
    //   let apiInstance = new SibApiV3Sdk.ContactsApi();
    //   let createContact = new SibApiV3Sdk.CreateContact(); // CreateContact | Values to create a client sendinblue

    //   createContact = {
    //     listIds: [3],
    //     email: email,
    //     updateEnabled: true,
    //     attributes: {
    //       NAME: name,
    //       ROLE: 2,
    //     },
    //   };

    //   apiInstance.createContact(createContact).then(
    //     (data) => {
    //       console.log("API called successfully. Returned data: " + data);
    //     },
    //     (error) => {
    //       console.error(error);
    //     }
    //   );
    // }

    // 6) create token for the new user
    const loggedInDate = Date.now();
    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: TOKEN_EXPIRE_IN,
    });

    newUser.lastLoggedIn = loggedInDate;
    newUser.save();

    // 7) send back token
    return res.status(201).json(token);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .send("Error signing up user. Please try again later");
  }
};
