const { userService } = require("../services");

const UserService = new userService();

class userController {

    // SIGN UP
    signUp = async (req, res) => {
        try {
            const user = await UserService.signUp({
                name: req.body.name,
                email: req.body.email,
                password: req.body.password
            });

            return res.status(201).json({
                data: user,
                success: true,
                message: "Successfully created a user.",
                error: {}
            });

        } catch (error) {
            console.log(error);

            if (error.message === "Email already exists") {
                return res.status(400).json({
                    data: {},
                    success: false,
                    message: error.message,
                    error: {}
                });
            }

            return res.status(500).json({
                data: {},
                success: false,
                message: "Something went wrong",
                error: {}
            });
        }
    };

    // SIGN IN
    signIn = async (req, res) => {
        try {
            const result = await UserService.signIn({
                email: req.body.email,
                password: req.body.password
            });

            return res.status(200).json({
                data: result,
                success: true,
                message: "Successfully logged in",
                error: {}
            });

        } catch (error) {
            console.log(error);

            if (
                error.message === "User not found" ||
                error.message === "Invalid credentials"
            ) {
                return res.status(400).json({
                    data: {},
                    success: false,
                    message: error.message,
                    error: {}
                });
            }

            return res.status(500).json({
                data: {},
                success: false,
                message: "Something went wrong",
                error: {}
            });
        }
    };
}

module.exports = userController;