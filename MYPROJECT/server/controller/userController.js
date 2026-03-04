import { USER } from "../Model/userModel.js";
import bcrypt from 'bcrypt';
export async function handleUserSignup(req, res) {
    if (req.body==undefined)
    {
        return res.status(400).json({ status: false, message: 'Provide details to create user' });
    }
    try {
            const { name, email, password } = req.body;
            if (!name || !email || !password) 
            {
                return res.status(400).json({ status: false, message: 'All details are mandatory' });
            }
            const isUser = await USER.findOne({ email });
            if (isUser) 
            {
                return res.status(400).json({ status: false, message: 'User with this email already exist' });
            }
                const hashPassword = await bcrypt.hash(password, 10);
                await USER.insertOne({ name, email, password: hashPassword });
                return res.status(201).json({ status: true, message: 'User created successfully' });
        }
        catch (error)
        {
            return res.status(500).json({ status: false, message: 'Server side error' });
        }
}

export async function handleUserLogin(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ status: false, message: "All fields are mandatory" });
        }
        else {
            const isPresent = await USER.findOne({ email });
            if (!isPresent) {
                return res.status(400).json({ status: false, message: "Invalid email" });
            }
            else {
                try {
                    const isMatchingPass = await bcrypt.compare(password, isPresent.password);
                    if (!isMatchingPass) {
                        return res.status(400).json({ status: false, message: "Invalid password" });
                    }
                    else {
                        const payload = {email};
                        const token = jwt.sign(payload, secretKey, { expiresIn: "7d" });
                        return res.status(200).json({ status: true, message: "Login Successfull", token, name: isPresent.name });

                    }
                } catch (error) {
                    return res.status(500).json({ status: false, message: "Internal server error" });
                }
            }
        }
    } catch (error) {

        return res.status(500).json({ status: false, message: "Server side Error" });

    }
}