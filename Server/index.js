import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        // user: "your_email_id",
        // pass: 'your_email_id_pass'
        user: "thegkc77@gmail.com",
        pass: "gkfm rjsq sbog rkgi"
    }
});

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

const otpStore = {}
let otp;
let userEmail;
app.post("/send-otp", async (req, res) => {
    userEmail = req.body.email;
    otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[userEmail] = otp;
    console.log(otpStore)
    await transporter.sendMail({
        from: "thegkc77@gmail.com",
        to: userEmail,
        subject: "OTP for verification",
        html: `<p>Your OTP for verification is <b>${otp}</b></p>`
    })
    res.json({ message: "OTP sent successfully", otp: otp })
})

app.post("/verify-otp", async (req, res) => {

    const enteredOtp = req.body.otp;
    console.log(enteredOtp, otp)
    if (enteredOtp == otp) {
        await transporter.sendMail({
            from: "thegkc77@gmail.com",
            to: userEmail,
            subject: "OTP Verified",
            html: `<p>Your OTP has been verified successfully.</p>`
        })
        const token = jwt.sign({ email: userEmail }, "ecommerce_secret_key", { expiresIn: "1h" })
        res.json({ message: "OTP verified successfully", token: token })

    } else {
        res.json({ message: "Invalid OTP" })
    }
})


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});