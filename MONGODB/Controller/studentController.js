import { studentModel } from "../Model/studentModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { OTP } from "../Model/otpModel.js";
import { sendEmail } from "../utils/nodemailer.js";
import { generateOtp } from "../utils/generateOtp.js";

export async function studentSignup(req, res) {
    try {
        if (req.body == undefined)
            return res.status(400).json({ status: false, message: "Input fields are not there" });
        const { email, age, password, name } = req.body;
        if (!email || !password || !age || !name) {
            return res.status(400).json({ status: false, message: "All fields are mandatory" });
        }
        else {
            let isDuplicate = await studentModel.findOne({ email });
            if (isDuplicate) {
                return res.status(409).json({ status: false, message: "Student with this email already exist" });

            }
            else {
                try {
                    const hassPass = await bcrypt.hash(password, 10);
                    await studentModel.insertOne({ name, email, password: hassPass, age });
                    return res.status(201).json({ status: true, message: "Student created successfully" });
                } catch (error) {
                    return res.status(500).json({ status: true, message: "Internal server error" });
                }
            }
        }

    } catch (error) {
        return res.status(500).json({ status: false, message: "Server side error" });

    }
}

export async function studentLogin(req, res) {
    try {
        if (req.body == undefined)
            return res.status(400).json({ status: false, message: "Input fields are not there" });
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ status: false, message: "All fields are mandatory" });
        }
        else {
            const isStudent = await studentModel.findOne({ email });
            if (!isStudent) {
                return res.status(400).json({ status: false, message: "Invalid email" });
            }
            else {
                const isCorrect = await bcrypt.compare(password, isStudent.password);
                if (!isCorrect) {
                    return res.status(400).json({ status: false, message: "Invalid password" });
                }
                else {
                    const token = jwt.sign({ email }, 'Deep@123', { expiresIn: "7d" });
                    return res.status(200).json({ status: true, message: "Login successfull", token });
                }
            }
        }

    } catch (error) {
        return res.status(500).json({ status: false, message: "Server side error" });

    }
}

export async function studentForgetPassword(req, res) {
    try {
        if (req.body == undefined)
            return res.status(400).json({ status: false, message: "Input fields are not there" });

        const { email } = req.body;
        if (!email) {
            return res.status(400).json({ status: false, message: "Provide email" });
        }
        else {
            const isPresent = await studentModel.findOne({ email });
            if (!isPresent) {
                return res.status(400).json({ status: false, message: "Student with this email not there" });
            }
            else {
                const isOtp = await OTP.findOne({ email });
                if (isOtp) {
                    return res.status(400).json({ status: false, message: "Otp send to student recently so try after some time" });
                }
                else {
                    const otp = generateOtp();
                    const hassOtp = await bcrypt.hash(otp, 10);
                    await OTP.insertOne({ email, otp: hassOtp });
                    sendEmail(email, 'OTP for Forget Password', otp);
                    res.cookie('email', email);
                    return res.status(200).json({ status: true, message: "Otp sent " });
                }
            }
        }

    } catch (error) {
        return res.status(500).json({ status: false, message: "Server side error" });
    }
}

export async function studentVerifyOtp(req, res) {
    try {
        const { email } = req.cookies;
        if (!email) {
            return res.status(400).json({ status: false, message: "Email is not there to verify" });
        }
        else {
            const isOtpPresent = await OTP.findOne({ email });
            if (!isOtpPresent) {
                return res.status(400).json({ status: false, message: "Invalid email or otp is expired" });
            }
            else {
                if (req.body == undefined)
                    return res.status(400).json({ status: false, message: "Send input fields" });
                const { otp } = req.body;
                if (!otp) {
                    return res.status(400).json({ status: false, message: "Otp is required" });
                }
                const decryptOtp = await bcrypt.compare(otp, isOtpPresent.otp);
                if (!decryptOtp) {
                    return res.status(400).json({ status: false, message: "Invalid otp" });
                }
                else {
                    const token = jwt.sign({ email }, 'Deep@123', { expiresIn: '7d' });
                    res.cookie('passwordToken', token);
                    return res.status(200).json({ status: true, message: "Otp verified" });
                }
            }
        }
    } catch (error) {
        return res.status(500).json({ status: false, message: "Server side error" });
    }
}

export async function studentChangePassword(req, res) {
    try {
        const { passwordToken } = req.cookies;
        if (!passwordToken) {
            return res.status(400).json({ status: false, message: "Otp is not verified" });
        }
        try {
            const payload = jwt.verify(passwordToken, 'Deep@123');
            const { email } = payload;
            if (req.body == undefined)
                return res.status(400).json({ status: false, message: "Send input fields" });
            const { newPassword, confirmPassword } = req.body;
            if (!newPassword || !confirmPassword) {
                return res.status(400).json({ status: false, message: "All details are mandatory" });
            }
            else {
                if (newPassword != confirmPassword) {
                    return res.status(400).json({ status: false, message: "Password and confirm Password are not matching" });
                }
                else {
                    const hassPass = await bcrypt.hash(newPassword, 10);
                    try {
                        await studentModel.findOneAndUpdate({ email }, { $set: {password:hassPass} })
                        return res.status(200).json({ status: true, message: "Password changed" });
                    } catch (error) {
                        return res.status(400).json({ status: false, message: "Can't updated password something went wrong" });
                    }

                }
            }



        } catch (error) {
            return res.status(400).json({ status: false, message: "Invalid token" });
        }
    } catch (error) {

    }
}