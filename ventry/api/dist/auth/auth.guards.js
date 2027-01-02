var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException, ForbiddenException, SetMetadata, } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { verifySessionToken } from '../lib/session-token.js';
export const ROLES_KEY = 'roles';
export const Roles = (...roles) => SetMetadata(ROLES_KEY, roles);
function extractBearerToken(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer '))
        return '';
    return authHeader.slice(7).trim();
}
let AuthGuard = class AuthGuard {
    reflector;
    constructor(reflector) {
        this.reflector = reflector;
    }
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = extractBearerToken(request.headers.authorization);
        const user = verifySessionToken(token);
        if (!user) {
            throw new UnauthorizedException('Sesi tidak valid atau Anda belum login.');
        }
        request.user = user;
        const requiredRoles = this.reflector.getAllAndOverride(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (requiredRoles && !requiredRoles.includes(user.role)) {
            throw new ForbiddenException('Anda tidak memiliki izin mengakses fitur ini.');
        }
        return true;
    }
};
AuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Reflector])
], AuthGuard);
export { AuthGuard };
let OptionalAuthGuard = class OptionalAuthGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = extractBearerToken(request.headers.authorization);
        request.user = token ? verifySessionToken(token) : null;
        return true;
    }
};
OptionalAuthGuard = __decorate([
    Injectable()
], OptionalAuthGuard);
export { OptionalAuthGuard };
//# sourceMappingURL=auth.guards.js.map