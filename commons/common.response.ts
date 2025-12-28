import {StatusCodes} from "http-status-codes"

interface IBaseResponse { // every response in code will have these properties
    status : boolean;
    statusCode : StatusCodes
}

interface IDataREsponse<T> extends IBaseResponse { // every reponse with data
    data: T
}


interface IMessageResponse<T> extends IBaseResponse {
    message: string;
    data?: T
}

export {
    IBaseResponse,
    IDataREsponse,
    IMessageResponse,
}

