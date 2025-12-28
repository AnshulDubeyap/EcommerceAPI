import { IChangePasswordRequest, ICheckCredentialsRequest, ICheckCredentialsResponse } from "./auth.dto";
import bcrypt from "bcryptjs";
import { UserRoleEnum } from "../../enums/userRole.enums";
import UserModel from "../../models/user.model";
import { IMessageResponse } from "../../commons/common.response";
import { StatusCodes } from "http-status-codes";
import { CustomError } from "../../errors/custom.error";


class AuthService {
    async checkCredentials(payload: ICheckCredentialsRequest) : Promise<IMessageResponse<ICheckCredentialsResponse>>{

        const checkUser = await UserModel.findOne({emailAddress: payload.emailAddress});

        if(!checkUser){
            return {
                status: false,
                statusCode: StatusCodes.BAD_REQUEST,
                message: "User does not exist",
            } as IMessageResponse<ICheckCredentialsResponse>;
        }

        const isPasswordMatch = await bcrypt.compare(payload.password, checkUser.password);

        if(!isPasswordMatch){
            return {
                status: false,
                statusCode: StatusCodes.BAD_REQUEST,
                message: "Invalid password",
            } as IMessageResponse<ICheckCredentialsResponse>;
        }

        return {
            status: true,
            statusCode: StatusCodes.OK,
            message: "Login successful",
            data: {
                _id: checkUser._id.toString(),
                name: checkUser.name,
                emailAddress: checkUser.emailAddress,
                userRole: checkUser.role,
                phone: checkUser.phone,
                isDefault: checkUser.isDefault,
                active: checkUser.active
            },
        } as IMessageResponse<ICheckCredentialsResponse>;
    }

    async newPasswordUpdate(data: IChangePasswordRequest): Promise<IMessageResponse<ICheckCredentialsResponse>> {
        const user = await UserModel.findOne({ emailAddress: data.emailAddress });

        if (!user) {
            throw new CustomError(StatusCodes.NOT_FOUND, "User not found");
        }

        user.password = data.password;
        user.isDefault = false;

        await user.save();

        return {
            status: true,
            statusCode: StatusCodes.OK,
            message: "Password updated successfully",
            data: {
                _id: user._id.toString(),
                name: user.name,
                emailAddress: user.emailAddress,
                userRole: user.role as UserRoleEnum,
                phone: user.phone,
                isDefault: false,
                active: user.active
            }
        };
    }

    
}

export default new AuthService();
