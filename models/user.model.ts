import { Schema, model } from "mongoose";
import { IUserSchema } from "../interface/user.interface";
import { UserRoleEnum } from "../enums/userRole.enums";
import bcrypt from "bcryptjs";

const userSchema = new Schema<IUserSchema>({
    name: { type: String, required: true },
    emailAddress: { type: String, required: true, unique: true },
    role: { type: String, enum: Object.values(UserRoleEnum), required: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    active: { type: Boolean, default: true },
    isDefault: { type: Boolean, default: true }
}, { timestamps: true });

// Method to compare password
userSchema.methods.comparePassword = async function(userPassword: string) : Promise<boolean> {

    return await bcrypt.compare(userPassword, this.password);
}

// Hook to autohash password before saving
userSchema.pre("save", async function (next : any) {
    if (!this.isModified("password")) {
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});


const UserModel = model<IUserSchema>('user', userSchema);

export default UserModel;
