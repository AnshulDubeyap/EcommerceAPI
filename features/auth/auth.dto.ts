import {UserRoleEnum} from "../../enums/userRole.enums";


interface ICheckCredentialsRequest{
    emailAddress: string;
    password: string;
}

interface ICheckCredentialsResponse {
    _id: string;
    emailAddress: string;
    phone: string;
    name: string;
    userRole: UserRoleEnum;
    isDefault: boolean;
    active: boolean;
}

interface IChangePasswordRequest{
    emailAddress: string;
    password: string;
}

export { ICheckCredentialsRequest, ICheckCredentialsResponse, IChangePasswordRequest};

