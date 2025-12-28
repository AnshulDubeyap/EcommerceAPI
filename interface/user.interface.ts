import { Document } from "mongoose";
import { UserRoleEnum } from "../enums/userRole.enums";

export interface IUserSchema extends Document {
    name: string;
    emailAddress: string;        
    role: UserRoleEnum;           
    password: string;
    phone: string;
    isDefault: boolean;
    active: boolean;
    comparePassword(userPassword: string): Promise<boolean>;
}
