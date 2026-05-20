import pino from "pino";
import { getTransport } from "./transport.ts";

export interface LoggerConfig {
    serviceName : string;
    logLevel ?: string;
    isDev : boolean
}

export const createLogger = ( config : LoggerConfig) => {
    return pino({
        name : config.serviceName as string,
        level : config.logLevel as string,
        base : {
         service: config.serviceName,
         env: config.isDev ? 'development' : 'production',
    },
    timestamp: pino.stdTimeFunctions.isoTime,
  } , getTransport(config.isDev));
}


export type Logger = ReturnType<typeof createLogger>;