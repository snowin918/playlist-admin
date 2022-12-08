import User from "../../models/User";
import connectDb from "../../utils/connectDb";
import { verifyToken } from "../../utils/verify";

var SibApiV3Sdk = require("sib-api-v3-sdk");
var defaultClient = SibApiV3Sdk.ApiClient.instance;
var apiKey = defaultClient.authentications["api-key"];
apiKey.apiKey =
  "REMOVED_SENDINBLUE_KEY899088bb3344e07604cc8028796fcea224031985da7ccd3e84d2e2f7761014cb-L5cPz7pOtm1qUvXd";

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
  let userId;
  try {
    const user = await verifyToken(req);
    userId = user.id;
  } catch (error) {
    console.log(error);
    return res.status(403).send("Invalid token");
    return;
  }

  try {
    const {
      fold,
      call,
      raise,
      allin,
      difficulty,
      sounds,
      email,
      optin,
      name,
      roles,
      trainingCount,
      hideFoldInPreflop,
    } = req.body;

    let user = await User.findOneAndUpdate(
      { _id: userId },
      {
        fold,
        call,
        raise,
        allin,
        difficulty,
        sounds,
        optin,
        name,
        email,
        roles,
        trainingCount,
        hideFoldInPreflop,
      }
    );

    console.log(hideFoldInPreflop, optin);
    console.log("optin req", req.body.email);

    if (optin == false) {
      let apiInstance = new SibApiV3Sdk.ContactsApi();
      let updateContact = new SibApiV3Sdk.UpdateContact(); // CreateContact | Values to create a client sendinblue

      updateContact = {
        emailBlacklisted: true,
      };

      var updateEmail = req.body.email;

      apiInstance.updateContact(updateEmail, updateContact).then(
        (data) => {
          console.log("API called successfully. Returned data: " + data);
        },
        (error) => {
          console.error(error);
        }
      );
    } else {
      let apiInstance = new SibApiV3Sdk.ContactsApi();
      let createContact = new SibApiV3Sdk.CreateContact(); // CreateContact | Values to create a client sendinblue

      if (roles.includes("premium") || roles.includes("ranges")) {
        var role = 1;
      } else {
        var role = 2;
      }

      createContact = {
        listIds: [3],
        email: email,
        updateEnabled: true,
        attributes: {
          NAME: name,
          ROLE: role,
        },
        emailBlacklisted: false,
      };

      apiInstance.createContact(createContact).then(
        (data) => {
          console.log("API called successfully. Returned data: " + data);
        },
        (error) => {
          console.error(error);
        }
      );
    }

    return res.status(203).send("User updated");
  } catch (e) {
    console.error(e);
    return res.status(500).send(e);
  }
}
