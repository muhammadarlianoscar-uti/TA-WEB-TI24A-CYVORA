import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { SessionPayload } from '../lib/session-token.js';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): SessionPayload | null => {
    const request = ctx.switchToHttp().getRequest();
    return request.user ?? null;
  },
);