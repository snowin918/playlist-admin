import jwt from "jsonwebtoken";
import connectDb from "../../../utils/connectDb";
import baseUrl from "../../../utils/baseUrl";
import { TOKEN_EXPIRE_IN } from "../../../utils/verify";
const passport = require("passport");
const request = require("request");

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
  const { reverse } = req.query;

  if (reverse) {
    request.post(
      {
        url: "https://api.twitter.com/oauth/request_token",
        oauth: {
          oauth_callback: `${encodeURIComponent(
            baseUrl + "/api/auth/twitter"
          )}`,
          consumer_key: process.env.TWITTER_CONSUMER_KEY,
          consumer_secret: process.env.TWITTER_CONSUMER_SECRET,
        },
      },
      function (err, r, body) {
        if (err) {
          res
            .status(500)
            .send("Error signing up user as twitter. Please try again later");
        }
        var jsonStr =
          '{ "' + body.replace(/&/g, '", "').replace(/=/g, '": "') + '"}';
        res.send(JSON.parse(jsonStr));
      }
    );
  } else {
    let oauth_verifier = "";
    let optin = "";

    try {
      optin = req.query.optin.substring(
        0,
        req.query.optin.indexOf("oauth_verifier=") - 1
      );

      oauth_verifier = req.query.optin.substring(
        req.query.optin.indexOf("oauth_verifier=") + 15
      );

      if (oauth_verifier) {
        request.post(
          {
            url: `https://api.twitter.com/oauth/access_token?oauth_verifier`,
            oauth: {
              consumer_key: process.env.TWITTER_CONSUMER_KEY,
              consumer_secret: process.env.TWITTER_CONSUMER_SECRET,
              token: req.query.oauth_token,
            },
            form: { oauth_verifier: oauth_verifier },
          },
          function (err, r, body) {
            if (err) {
              return res.status(500).send(err.message);
            }

            const bodyString =
              '{ "' + body.replace(/&/g, '", "').replace(/=/g, '": "') + '"}';
            const parsedBody = JSON.parse(bodyString);

            req.query["login"] = req.query["login"];
            req.query["login"] = req.query["login"];
            req.query["_fprom_track"] = req.query["_fprom_track"];
            req.body["oauth_token"] = parsedBody.oauth_token;
            req.body["oauth_token_secret"] = parsedBody.oauth_token_secret;
            req.body["user_id"] = parsedBody.user_id;

            passport.authenticate(
              "twitter-token",
              { session: false },
              function (error, user, info) {
                if (error) {
                  return res.status(500).send({ error });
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

                    return res.status(201).json({ token: token });
                  } else {
                    console.error(error);
                    res
                      .status(500)
                      .send(
                        "Error signing up user as twitter. Please try again later"
                      );
                  }
                }
              }
            )(req, res, () => console.log(arguments));
          }
        );
      } else {
        res
          .status(500)
          .send("Error signing up user as twitter. Please try again later");
      }
    } catch (e) {
      console.log(e);
      res
        .status(500)
        .send("Error signing up user as twitter. Please try again later");
    }
  }
}
