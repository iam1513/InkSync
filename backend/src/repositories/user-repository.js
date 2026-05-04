const User = require("../models/user");

class UserRepo {

    async findByEmail(email) {
        try {
            return await User.findOne({ email });
        } catch (error) {
            throw error;
        }
    }

    async create(data) {
        try {
            const user = new User(data);
            return await user.save();
        } catch (error) {
            throw error;
        }
    }

}

module.exports = UserRepo;