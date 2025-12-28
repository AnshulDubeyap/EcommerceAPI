import {createLogger, format, transports} from "winston";

export const logger = createLogger({
     level : 'info',
     format : format.combine(
        format.colorize(),
        format.timestamp({format: "DD-MM-YYYY HH:mm:ss"}),
        format.printf(({ timestamp, level, message, ...meta })=>{
            return `[${timestamp}] ${level}: ${message} ${Object.keys(meta).length ? JSON.stringify(meta) : ''}`;
        })
    )
    ,
    transports : [new transports.Console()]
})

