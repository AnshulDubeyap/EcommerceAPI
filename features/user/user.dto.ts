import { UserRoleEnum } from "../../enums/userRole.enums";

interface ISelfRegisterRequest {
    name: string;
    emailAddress: string;
    password: string;
    phone: string;
    role?: UserRoleEnum.USER
}


interface IAdminCreateSellerRequest{
    name: string;
    emailAddress: string;
    password: string;
    phone: string;
    role: UserRoleEnum.SELLER
}

export { ISelfRegisterRequest, IAdminCreateSellerRequest };