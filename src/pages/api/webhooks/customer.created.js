/* eslint-disable no-console, consistent-return */

const nodemailer = require('nodemailer');

const customerCreated = async (webhook) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      port: 465,
      secure: true,
      auth: {
        user: `${process.env.EMAIL_ADDRESS}`,
        pass: `${process.env.EMAIL_PASSWORD}`,
      },
    });

    const mailOptions = {
      from: 'support@rangetrainerpro.com',
      to: ['mattmcegg@gmail.com'],
      subject: 'New RangeTrainer.app Customer!',
      text: '' + JSON.stringify(webhook.data.object.email) + '\n\n',
    };

    //console.log('Sending Email')

    transporter.sendMail(mailOptions, (err, response) => {
      if (err) {
        console.error('Error: ', err);
      } else {
        console.log('Response: ', response);
        return res.status(200).json('Recovery email sent.');
      }
    });
  } catch (exception) {
    console.warn(`[customerCreated] ${exception}`);
  }
};

export default customerCreated;
