import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { createSessionToken } from '../../lib/session-token.js';
import { hashPassword, verifyPassword } from '../../lib/password.js';
import { normalizeEmail } from '../../lib/formatters.js';
import { verifyFirebaseIdToken } from '../../lib/firebase-admin.js';

@Injectable()
export class AuthService {
  constructor(private db: DatabaseService) {}

  private buildAuthResponse(user: {
    id: string;
    email: string;
    name: string;
    role: string;
  }) {
    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    };
  }

  async register(email: string, name: string, password: string) {
    const cleanEmail = normalizeEmail(email);

    const existing = await this.db.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      throw new ConflictException('Email sudah terdaftar.');
    }

    const user = await this.db.user.create({
      data: {
        email: cleanEmail,
        name: name.trim(),
        password: hashPassword(password),
        role: 'USER',
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });

    return this.buildAuthResponse(user);
  }

  async login(email: string, password: string) {
    const cleanEmail = normalizeEmail(email);

    const user = await this.db.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user || !user.password || !verifyPassword(password, user.password)) {
      throw new UnauthorizedException('Email atau password salah.');
    }

    return this.buildAuthResponse(user);
  }

  async loginWithFirebase(idToken: string) {
    const fbUser = await verifyFirebaseIdToken(idToken);

    if (!fbUser) {
      throw new UnauthorizedException(
        'Token Firebase tidak valid atau kedaluwarsa.',
      );
    }

    const user = await this.db.user.upsert({
      where: { email: fbUser.email },
      update: {
        firebaseUid: fbUser.uid,
      },
      create: {
        email: fbUser.email,
        name: fbUser.name,
        firebaseUid: fbUser.uid,
        role: 'USER',
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    });

    return this.buildAuthResponse(user);
  }

  async getProfile(userId: string) {
    const user = await this.db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Pengguna tidak ditemukan.');
    }

    return user;
  }
}
