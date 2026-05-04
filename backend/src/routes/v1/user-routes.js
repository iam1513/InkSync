const express = require("express");
const { userController } = require("../../controllers");

const UserController = new userController()

const router = express.Router();

router.post("/signUp", UserController.signUp)
router.post("/signIn", UserController.signIn)


module.exports = router