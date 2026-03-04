import nodemailer from 'nodemailer';
import {config} from 'dotenv';
config();

const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.NODEMAILER_EMAIL,
        pass:process.env.NODEMAILER_PASS
    }
})

export async function sendEmail(to,subject,otp)
{
    try {
        await transporter.sendMail({
        from:process.env.NODEMAILER_EMAIL,
        to,
        subject,
        html:`The otp is ${otp} is valid till 5 minutes`
    })
    } catch (error) {
        throw Error(error)
    }
}