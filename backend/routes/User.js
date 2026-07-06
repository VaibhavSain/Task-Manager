const express = require("express");

//controlling functions
const { signupUser, loginUser } = require("../controllers/userController.js");

const router = express.Router();
router.use(express.json());
//login route
router.post("/login", loginUser);
//signup route
router.post("/signup", signupUser);

module.exports = router;
