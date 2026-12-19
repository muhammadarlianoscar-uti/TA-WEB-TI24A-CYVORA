import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { verifySessionToken } from '../lib/session-token';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader: string = request.headers.authorization || '';
    const token = authHeader.replace('Bearer ', '').trim();

    const user = verifySessionToken(token);
    if (!user) {
      throw new UnauthorizedException('Sesi tidak valid atau Anda belum login.');
    }

    request.user = user;

    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (requiredRoles && !requiredRoles.includes(user.role)) {
      throw new ForbiddenException('Anda tidak memiliki izin mengakses fitur ini.');
    }

    return true;
  }
}