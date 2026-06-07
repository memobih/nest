import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map((data) => {
        return {
          message: 'Success',
          responseCode: response.statusCode || 200,
          timeExecution: new Date().toISOString(),
          duration: `${Date.now() - now}ms`,
          data: data || {},
        };
      }),
      catchError((err) => {
        const status =
          err instanceof HttpException
            ? err.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;
        const errorMessage = err.message || 'Internal server error';

        throw new HttpException(
          {
            error: errorMessage,
            errorCode: status,
            timeExecution: new Date().toISOString(),
            stack: err.stack || '',
          },
          status,
        );
      }),
    );
  }
}
