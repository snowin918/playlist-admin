const SibApiV3Sdk = require('sib-api-v3-sdk');
const defaultClient = SibApiV3Sdk.ApiClient.instance;

// Configure API key authorization: api-key
var apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey =
  'REMOVED_SENDINBLUE_KEY899088bb3344e07604cc8028796fcea224031985da7ccd3e84d2e2f7761014cb-L5cPz7pOtm1qUvXd';

var apiInstance = new SibApiV3Sdk.SMTPApi();

const sendinblue = async (sendSmtpEmail) => {
  await apiInstance.sendTransacEmail(sendSmtpEmail).then(
    function (data) {
      console.log(data);
      return true;
    },
    function (error) {
      console.error(error);
      return false;
    }
  );
};

export default sendinblue;
