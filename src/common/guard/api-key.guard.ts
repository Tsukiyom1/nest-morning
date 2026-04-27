import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  private readonly validKey = 'my-secret';
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    const apiKey = request.headers['x-api-key'] as string;

    if (!apiKey || apiKey !== this.validKey) {
      throw new UnauthorizedException('Invalid API key');
    }

    return true;
  }
}
