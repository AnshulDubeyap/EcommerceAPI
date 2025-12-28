import { StatusCodes } from "http-status-codes";

export class CustomError extends Error {
    public readonly statusCode: StatusCodes;
    public readonly errorMessage: string;

    constructor(statusCode: StatusCodes, errorMessage: string) {
        super(errorMessage);
        this.statusCode = statusCode;
        this.errorMessage = errorMessage;

        Object.setPrototypeOf(this, CustomError.prototype); // hepls with proper stacktrace in typescript
    }
}