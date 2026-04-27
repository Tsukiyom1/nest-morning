import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Response, Request } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const now = Date.now();

    const { method, originalUrl } = req;

    console.log(`[${method}] ${originalUrl} - ${now}`);
    next();
  }
}
