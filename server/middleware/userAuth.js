
import jwt from 'jsonwebtoken';

const userAuth = async (req, res, next) => {

    const token = req.cookies.token;
        console.log("Cookies received:", req.cookies);


    if (!token) {

        return res.json({ success: false, message: "Unauthorized. Login again" });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
            console.log("✅ Token decoded:", tokenDecode);


        if (tokenDecode.id) {
            req.userId = tokenDecode.id;
            next();
        } else {
            return res.json({ success: false, message: "Unauthorized. Login again" });
        }

    } catch (error) {
            console.error("❌ JWT Verify Error:", error.message);

        return res.json({ success: false, message: "Invalid token" });
    }

}

export default userAuth;

