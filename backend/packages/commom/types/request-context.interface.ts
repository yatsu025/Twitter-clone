export interface IRequestContext {
  requestId: string;
  userId?: string;
  tokenPayload?: {
    roles: string[];
    [key: string]: any;
  };
}