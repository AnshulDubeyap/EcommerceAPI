import { Session } from "express-session";
import { UserRoleEnum } from "../enums/userRole.enums";

type ISession = Session & {
    user: {
        _id: string,
        name: string,
        emailAddress: string,
        role: UserRoleEnum,
        phone: string,
        active: boolean,
        isDefault: boolean
    },
    save:()=> void;
}

export default ISession