
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail', // Or any other service
    auth: {
        user: process.env.EMAIL_USER, // Add to .env file
        pass: process.env.EMAIL_PASS, // Add to .env file (use App Password for Gmail)
    },
});

const sendReminderEmail = async (to, username, habitTitle) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject: `Don't forget your habit: ${habitTitle}`,
        text: `Hi ${username},\n\nThis is a friendly reminder to complete your habit: "${habitTitle}".\n\nKeep up the great work!\n\nThe Habit Tracker Team`,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Reminder email sent to ${to}`);
    } catch (error) {
        console.error(`Error sending email: ${error}`);
    }
};

module.exports = { sendReminderEmail };