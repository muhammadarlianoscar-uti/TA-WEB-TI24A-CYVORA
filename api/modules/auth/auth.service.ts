import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import { createSessionToken } from '../../lib/session-token';

@Injectable()
export class AuthService {
  constructor(private db: DatabaseService) {}

  async register(email: string, name: string, password: string) {
    const existing = await this.db.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('Email sudah terdaftar.');

    const user = await this.db.user.create({
      data: { email, name, password, role: 'USER' },
    });

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token,
    };
  }
}