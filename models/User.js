import mongoose, {Schema} from "mongoose";
import argon2 from "argon2";

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, {timestamps: true});

userSchema.pre('save', async function () {
    if (!this.isModified("password")) return;

    this.password = await argon2.hash(this.password);
});

userSchema.methods.isPasswordCorrect = async function(password) {
    return await argon2.verify(this.password, password);
}

export const User = mongoose.model("User", userSchema);
