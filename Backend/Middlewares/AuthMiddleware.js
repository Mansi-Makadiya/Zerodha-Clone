const User = require("../models/UserModel");
require("dotenv").config();
const jwt = require("jsonwebtoken");

//ye function her req pe check karega user logged hai ya nahi
module.exports.userVerification = (req, res) => {
  const token = req.cookies.token
  if (!token) {
    return res.json({ status: false })
  }
  jwt.verify(token, process.env.TOKEN_KEY, async (err, data) => {
    if (err) {
     return res.json({ status: false })
    } else {
      const user = await User.findById(data.id)
      if (user) return res.json({ status: true, user: user.username })
      else return res.json({ status: false })
    }
  })
}

// Simple Flow (VERY IMPORTANT)
//    Request aayi
//    Cookie se token liya
//    Token verify kiya
//    Token valid:
//    DB se user nikala
//    user mila → allow
//    Invalid:
//        reject