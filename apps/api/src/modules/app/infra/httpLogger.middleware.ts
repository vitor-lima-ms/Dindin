import { ConfigService } from '@nestjs/config';
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

type RequestLogOutput = Record<
  string,
  | boolean
  | null
  | number
  | RequestLogOutput[]
  | string
  | unknown
  | { [key: string]: RequestLogOutput }
>;

@Injectable()
export default class HttpLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger(HttpLoggerMiddleware.name);

  constructor(private readonly configService: ConfigService) {}

  public use(req: Request, res: Response, next: NextFunction): void {
    if (this.configService.get('LOG_REQUESTS') !== 'true') return next();

    const output: RequestLogOutput = {};
    const startTime = Date.now();
    output['startTime'] = new Date(startTime).toISOString();
    res.on('finish', () => {
      output['ip'] = req.ip;
      output['endpoint'] = req.originalUrl;
      output['method'] = req.method;
      if (this.configService.get('NODE_ENV') === 'development')
        this.helper(req, output);
      output['statusCode'] = res.statusCode;
      const endTime = Date.now();
      output['endTime'] = new Date(endTime).toISOString();
      output['interval'] = `${(endTime - startTime) / 1000}s`;

      this.logger.log(output);
    });

    next();
  }

  private helper(req: Request, output: RequestLogOutput): void {
    const normalizedReqMethod = req.method.trim().toLowerCase();
    if (normalizedReqMethod === 'get' || normalizedReqMethod === 'delete') {
      output['query'] = req.query;
      output['params'] = req.params;
    } else {
      output['body'] = req.body;
    }
  }
}
