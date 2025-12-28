import { IAdminCreateSellerRequest, ISelfRegisterRequest } from "./user.dto";
import UserModel from "../../models/user.model";
import { UserRoleEnum } from "../../enums/userRole.enums";
import { StatusCodes } from "http-status-codes";
import { IMessageResponse } from "../../commons/common.response";
import { CustomError } from "../../errors/custom.error";
import { generateTempPassword } from "../../helpers/helper.passwordHepler";
import { sendSellerCredentials } from "../../helpers/helper.emailHelper";
import { logger } from "../../utils/logger";

class UserService {
    async registerUser(userDetails: ISelfRegisterRequest): Promise<IMessageResponse<any>> {
        
        const checkUser = await UserModel.findOne({ emailAddress: userDetails.emailAddress });

        if (checkUser) {
            throw new CustomError( StatusCodes.BAD_REQUEST, "User already exists");
        }

       
        const newUser = new UserModel({
            name: userDetails.name,
            emailAddress: userDetails.emailAddress.toLowerCase(),
            phone: userDetails.phone,
            role: userDetails.role || UserRoleEnum.USER,  
            password: userDetails.password,
            isDefault: false,
            active: true
        });

        await newUser.save();

        logger.info(`[Self-registered user created]: ${newUser.emailAddress}`);

        return {
            status: true,
            statusCode: StatusCodes.CREATED,
            message: "Registered successfully. You are now logged in.",
            data: {
                _id: newUser._id.toString(),
                name: newUser.name,
                emailAddress: newUser.emailAddress,
                role: newUser.role,
                phone: newUser.phone,
                isDefault: newUser.isDefault
            }
        };
    }

    // 2. Admin creates a seller
    async createSeller(sellerDetails: IAdminCreateSellerRequest): Promise<IMessageResponse<any>> {
        // Check if user already exists
        const checkUser = await UserModel.findOne({ emailAddress: sellerDetails.emailAddress });

        if (checkUser) {
            throw new CustomError(StatusCodes.BAD_REQUEST, "User already exists");
        }

        // Only allow seller role
        if (sellerDetails.role !== UserRoleEnum.SELLER) {
            throw new CustomError(, StatusCodes.BAD_REQUEST);
        }

        // Generate temporary password
        const tempPassword = generateTempPassword(12);

        const newSeller = new UserModel({
            name: sellerDetails.name,
            emailAddress: sellerDetails.emailAddress.toLowerCase(),
            phone: sellerDetails.phone,
            role: UserRoleEnum.SELLER,
            password: tempPassword,  // pre-save hook hashes it
            isDefault: true,         // Force password change on first login
            active: true
        });

        await newSeller.save();

        // Send email with temp password
        try {
            await sendSellerCredentials(
                sellerDetails.emailAddress,
                sellerDetails.name,
                tempPassword
            );
            logger.info(`Seller credentials email sent to ${sellerDetails.emailAddress}`);
        } catch (emailError: any) {
            logger.error("Failed to send seller credentials email", emailError);
            // Don't fail creation — admin can resend later
        }

        logger.info(`[Seller created by admin]: ${newSeller.emailAddress}`);

        return {
            status: true,
            statusCode: StatusCodes.CREATED,
            message: "Seller created successfully. Temporary password sent to email.",
            data: {
                _id: newSeller._id.toString(),
                name: newSeller.name,
                emailAddress: newSeller.emailAddress,
                role: newSeller.role,
                phone: newSeller.phone,
                isDefault: true
            }
        };
    }
}

export default new UserService();