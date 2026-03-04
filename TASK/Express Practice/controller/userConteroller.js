import { OTP } from "../model/otpModel.js";
import { USER } from "../model/userModel.js";
import bcrypt from 'bcrypt';
import { generateOtp } from "../utils/generateOtp.js";
import { sendEMail } from "../utils/nodemailer.js";
import jwt from 'jsonwebtoken';

export async function userSignup(req, res) {
    try {
        console.log(req.body);
        if (req.body == undefined) {
            return res.status(400).json({ message: 'No input field is there' });
        }
        const { email, password, age } = req.body;
        if (!email || !password || !age) {
            return res.status(400).json({ message: 'All input fields are mandatory' });
        }
        const isUser = await USER.findOne({ email });
        if (isUser) {
            return res.status(409).json({ message: 'User with this email already exist' });
        }
        else {
            const hassPass = await bcrypt.hash(password, 10);
            await USER.insertOne({ email, password: hassPass, age });
            return res.status(200).json({ message: 'User created successfully' });
        }
    } catch (error) {
        return res.status(500).json({ message: 'Server side error' });
    }
}
export async function userLogin(req, res) {
    try {
        if (req.body == undefined) {
            return res.status(400).json({ message: 'No input field is there' });
        }
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'All input fields are mandatory' });
        }
        const isUser = await USER.findOne({ email });
        if (!isUser) {
            return res.status(400).json({ message: 'Invalid Email' });
        }
        else {
            const decodePass = await bcrypt.compare(password, isUser.password);
            if (!decodePass) {
                return res.status(400).json({ message: 'Invalid Password' });
            }
            else {
                return res.status(200).json({ message: 'Login Successfull' });
            }
        }

    } catch (error) {
        return res.status(500).json({ message: 'Server side error' });
    }
}

export async function userForgetPassword(req, res) {
    try {
        if (req.body == undefined) {
            return res.status(400).json({ message: 'No input field is there' });
        }
        else {
            const { email } = req.body;
            if (!email) {
                return res.status(400).json({ message: 'All input fields are mandatory' });
            }
            else {
                const isPresent = await USER.findOne({ email });
                if (!isPresent) {
                    return res.status(400).json({ message: 'User with this email does not exist' });
                }
                else {
                    const isOtpPresent = await OTP.findOne({ email });
                    if (isOtpPresent) {
                        return res.status(409).json({ message: 'Otp already sent please try after sometime' });
                    }
                    else {
                        const otp = generateOtp();
                        sendEMail(email, 'Otp to reset password', otp);
                        const hassOtp = await bcrypt.hash(otp, 10);
                        await OTP.insertOne({ email, otp: hassOtp });
                        res.cookie('email', email);
                        return res.status(200).json({ message: 'Otp sent successfully' });
                    }
                }
            }
        }
    } catch (error) {
        return res.status(500).json({ message: 'Server side error' });
    }
}

export async function userotpVerify(req, res) {
    try {
        const { email } = req.cookies;
        if (!email) {
            return res.status(400).json({ message: 'No email is there to verify' });
        }
        else {
            const isPresent = await OTP.findOne({ email });
            if (!isPresent) {
                return res.status(400).json({ message: 'Otp is expired please try again' });
            }
            else {
                if (req.body == undefined) {
                    return res.status(400).json({ message: 'No input field is there' });
                }
                const { otp } = req.body;
                if (!otp) {
                    return res.status(400).json({ message: 'All input fielda are mandatory' });
                }
                else {
                    const isMatching = await bcrypt.compare(otp, isPresent.otp);
                    if (!isMatching) {
                        return res.status(400).json({ message: 'Invalid otp' });
                    }
                    else {
                        const token = jwt.sign({ email }, 'Deep@123', { expiresIn: '1d' });
                        res.cookie('token', token);
                        return res.status(200).json({ message: 'Otp verified' });
                    }
                }
            }
        }


    } catch (error) {
        return res.status(500).json({ message: 'Server side error' });
    }
}

export async function userchangePassword(req, res) {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(500).json({ message: 'Otp is not verified' });
        }
        else {
            try {
                const payload = jwt.verify(token, 'Deep@123');
                const {email}=payload;
                if (req.body == undefined) {
                    return res.status(400).json({ message: 'No input fields are there' });
                }
                const { newPassword, confirmPassword } = req.body;
                if (!newPassword || !confirmPassword) {
                    return res.status(400).json({ message: 'All input fields are mandatory' });
                }
                else {
                    if (newPassword != confirmPassword) {
                        return res.status(400).json({ message: 'New Password and confirm password are not matching' });
                    }
                    else {
                        const hassPass = await bcrypt.hash(newPassword, 10);
                        await USER.findOneAndUpdate({email},{$set:{password:hassPass}});
                        res.clearCookie('email');
                        res.clearCookie('token');
                        return res.status(200).json({ message: 'Password changed successfully' });
                    }
                }
            } catch (error) {
                        return res.status(400).json({ message: 'Invalid token' });
            }
        }
    } catch (error) {
                    return res.status(500).json({ message: 'Server side error' });
    }
}