import uuidv4 from 'uuid/v4';
import objectId from '../../../utils/generateObject';
import SHA256 from 'sha256';
import bcrypt from 'bcrypt';
import User from '../../../models/User';
import Cart from '../../../models/Cart';
const passport = require('passport');
const TwitterTokenStrategy = require('passport-twitter-token');
const FacebookTokenStrategy = require('passport-facebook-token');
const GoogleTokenStrategy = require('passport-google-token').Strategy;

// var SibApiV3Sdk = require("sib-api-v3-sdk");
// var defaultClient = SibApiV3Sdk.ApiClient.instance;
// var apiKey = defaultClient.authentications["api-key"];
// apiKey.apiKey = "";

// const FirstpromoterApiNode = require("firstpromoter-api-node");

// const firstpromoterApiNode = new FirstpromoterApiNode({
//   key: "54df04f43a8763af8c1bb42039c9c808",
//   wid: "3def14df91055edad841",
// });

module.exports = function () {
  passport.use(
    new TwitterTokenStrategy(
      {
        consumerKey: process.env.TWITTER_CONSUMER_KEY,
        consumerSecret: process.env.TWITTER_CONSUMER_SECRET,
        includeEmail: true,
        passReqToCallback: true,
      },
      async function (req, token, tokenSecret, profile, done) {
        const { optin, login, _fprom_track } = req.query;

        let user = await User.findOne({ 'twitter.id': profile.id });

        if (!user && login == 'true') {
          return done('Invalid login attempt. Please try again.', null);
        }

        if (!user) {
          user = await generateUserFromSocialLoginInfo({
            name: profile.displayName ? profile.displayName : 'TwitterUser',
            email: profile.emails[0].value,
            password: uuidv4(),
            provider: {
              id: profile.id,
              token: token,
              tokenSecret: tokenSecret,
            },
            providerType: 'twitter',
            optin: optin == 'true' ? true : false,
            _fprom_track,
          });

          if (user.error) {
            return done(user.message, null);
          } else {
            return done(null, user);
          }
        } else {
          return done(null, user);
        }
      }
    )
  );
  passport.use(
    new FacebookTokenStrategy(
      {
        clientID: process.env.FACEBOOK_CLIENT_ID,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
        passReqToCallback: true,
        profileFields: ['id', 'emails', 'name'],
      },
      async function (req, accessToken, refreshToken, profile, done) {
        const { optin, login, _fprom_track } = req.query;

        let user = await User.findOne({ email: profile.emails[0].value });

        //if user exists and profileid is null

        if (user && user.facebook?.id == null) {
          let userDataNoFacebook = {};
          let imageUrlMerge = `https://graph.facebook.com/${profile.id}/picture?type=large`;
          let providerNoFacebook = {
            id: profile.id,
            token: accessToken,
            name: profile.name.givenName + ' ' + profile.name.familyName,
            imageURL: imageUrlMerge,
          };
          userDataNoFacebook['facebook'] = providerNoFacebook;
          await User.findOneAndUpdate(
            { _id: user.id },
            { facebook: providerNoFacebook }
          );
        }

        if (!user) {
          console.log('user not found -- creating new');
          user = await generateUserFromSocialLoginInfo({
            name: profile.displayName
              ? profile.displayName
              : profile.name.givenName + ' ' + profile.name.familyName,
            email: profile.emails[0].value,
            password: uuidv4(),
            provider: {
              id: profile.id,
              token: accessToken,
            },
            providerType: 'facebook',
            optin: optin == 'true' ? true : false,
            _fprom_track,
          });

          if (user.error) {
            return done(user.message, null);
          } else {
            return done(null, user);
          }
        } else {
          //console.log({ user });
          return done(null, user);
        }
      }
    )
  );
  passport.use(
    new GoogleTokenStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        passReqToCallback: true,
      },
      async function (req, accessToken, refreshToken, profile, done) {
        const { optin, login, _fprom_track } = req.query;

        let user = await User.findOne({
          email: profile.emails[0].value.toLowerCase(),
        });

        //console.log("BOOM", user);

        if (user && user.google?.id == null) {
          let userDataNoGoogle = {};
          let providerNoGoogle = {
            id: profile.id,
            token: accessToken,
            name: profile.displayName,
          };
          userDataNoGoogle['google'] = providerNoGoogle;
          await User.findOneAndUpdate(
            { _id: user.id },
            { google: providerNoGoogle }
          );
          //await userDataNoGoogle.save();
        }

        if (!user) {
          user = await generateUserFromSocialLoginInfo({
            name: profile.displayName,
            email: profile.emails[0].value.toLowerCase(),
            password: uuidv4(),
            provider: {
              id: profile.id,
              token: accessToken,
            },
            providerType: 'google',
            optin: optin == 'true' ? true : false,
            _fprom_track,
          });

          if (user.error) {
            return done(user.message, null);
          } else {
            return done(null, user);
          }
        } else {
          // if (login == "true") {
          return done(null, user);

          // } else {
          //   return done("User already exists with this account.", null);
          // }
        }
      }
    )
  );
};

async function generateUserFromSocialLoginInfo({
  name,
  email,
  password,
  provider,
  providerType,
  optin,
  _fprom_track,
}) {
  const user = await User.findOne({ email: email });
  console.log(
    '..............................running generate...............................'
  );
  if (user) {
    return { user };
  }

  let passwordSHA = SHA256(password);
  const hash = await bcrypt.hash(passwordSHA, 10);

  let userData = {
    _id: objectId(),
    name,
    email,
    password: hash,
    username: email,
    optin,
    'services.password.bcrypt': hash,
  };

  userData[providerType] = provider;

  const newUser = await new User(userData).save();
  const ownerId = newUser._id;
  await new Cart({ _id: objectId(), user: ownerId }).save();

  if (_fprom_track) {
    console.log(_fprom_track);
    try {
      //TODO: Firstpromoter
      // const fpInit = await firstpromoterApiNode.post("track/signup", {
      //   email: email,
      //   tid: _fprom_track,
      // });
    } catch (e) {
      console.log(e);
    }
  }
  //TODO: Send in blue optin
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
  //console.log('newUser', newUser);
  return newUser;
}
