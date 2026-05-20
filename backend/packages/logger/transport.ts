import pino from 'pino';

export const getTransport = (isDev: boolean) => {
  if (isDev) {
    return pino.transport({
      target: 'pino-pretty',
      options: {
        colorize: true,
        ignore: 'pid,hostname',
        translateTime: 'SYS:yyyy-mm-dd HH:MM:ss.l',
      },
    });
  }
  return undefined;
};