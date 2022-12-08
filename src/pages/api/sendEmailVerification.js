const nodemailer = require('nodemailer');

export default async (req, res) => {
  const { email } = req.query;
  try {
    const code = `${Math.floor(100000 + Math.random() * 900000)}`;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: `${process.env.EMAIL_ADDRESS}`,
        pass: `${process.env.EMAIL_PASSWORD}`,
      },
    });

    const mailOptions = {
      from: 'support@rangetrainerpro.com',
      to: `${email}`,
      subject: 'RangeTrainer.app.com - Confirm Email Address',
      text: `Verification Code: ${code}\n`,
    };

    transporter.sendMail(mailOptions, (err, response) => {
      if (err) {
        console.error('Error: ', err);
        return res.status(200).json({ code, success: false });
      } else {
        console.log('Response: ', response);
        return res.status(200).json({ code, success: true });
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ code, success: false });
  }
};
