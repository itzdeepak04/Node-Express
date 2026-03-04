import nodemailer from 'nodemailer';

const transporter=nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:'deepunahak64@gmail.com',
        pass:'pfdr bzwz wice zbrf'
    }
});
export async function sendEMail(to,subject, otp)
{
    try {
        await transporter.sendMail(
            {
                from:'deepunahak64@gmail.com',
                to,
                subject,
                html:`Your otp for reset password is ${otp}`
            }
        )
    } catch (error) {
        throw Error(error);
    }
}