const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true, //forces username
            trim: true, //removes any spaces
        },
        email: {
            type: String,
            required: true,
            unique: true, //no dupes
            lowercase: true,
        },
        password:{
            type: String,
            required: true,
            minlength: 6 //basic for now
        },
    },
    {timestamps: true } //auto created
);

// Export the model so it can be used in routes
module.exports = mongoose.model("User", userSchema);