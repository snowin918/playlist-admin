const SibApiV3Sdk = require('sib-api-v3-sdk');
const defaultClient = SibApiV3Sdk.ApiClient.instance;
var apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey =
  'REMOVED_SENDINBLUE_KEY899088bb3344e07604cc8028796fcea224031985da7ccd3e84d2e2f7761014cb-L5cPz7pOtm1qUvXd';
var apiInstance = new SibApiV3Sdk.SMTPApi();

export default async (req, res) => {
  console.log('Starting Email Send', new Date());
  const { name, email, subject, msg = '' } = req.body; //We will use this later
  let sendSmtpEmail = {
    to: [
      {
        email: email,
      },
    ],
    templateId: 14,
    params: {
      name: name,
      subject: subject,
      NAME: name,
      BODY: msg,
    },
  };
  let sib = await apiInstance.sendTransacEmail(sendSmtpEmail).then(
    function (data) {
      console.log('data', data);
      return true;
    },
    function (error) {
      console.error('error', error);
      return false;
    }
  );
  console.log('sib', sib);
  console.log('Ending Email Send', new Date());
  res.send('success');
};
