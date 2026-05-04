const { UserRepo } = require("../repositories");

const userRepo = new UserRepo();

const jwt = require("jsonwebtoken");

class userService {

    async signUp(data) {
        try {
            const { email } = data;

            // BUSINESS LOGIC HERE
            const existingUser = await userRepo.findByEmail(email);

            if (existingUser) {
                throw new Error("Email already exists");
            }

            // [ next step: hash password — important ]
            const user = await userRepo.create(data);

            return user;

        } catch (error) {
            console.log("Something went wrong in User Service SignUp");
            throw error;
        }
    }

    async signIn(data) {
        try {
            const { email, password } = data;

            // 1. Check user exists
            const user = await userRepo.findByEmail(email);

            if (!user) {
                throw new Error("User not found");
            }

            // 2. Compare password
            const isMatch = await user.comparePassword(password);

            if (!isMatch) {
                throw new Error("Invalid credentials");
            }

            // 3. Generate JWT
            const token = jwt.sign(
                {
                    id: user._id,
                    email: user.email
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1h"
                }
            );

            return {
                user,
                token
            };
            
        } catch (error) {
            console.log("Something went wrong in User Service SignIn");
            throw error;
        }
    }

}

module.exports = userService;