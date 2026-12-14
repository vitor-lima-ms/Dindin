import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    user: {
      readonly id: string;
      readonly email: string;
      readonly firstName: string;
      readonly lastName: string;
    };
  }
}
