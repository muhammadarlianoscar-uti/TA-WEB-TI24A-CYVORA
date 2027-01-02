var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException, ConflictException, NotFoundException, BadRequestException, } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { createSessionToken } from '../../lib/session-token.js';
import { hashPassword, verifyPassword } from '../../lib/password.js';
import { normalizeEmail } from '../../lib/formatters.js';
import { verifyFirebaseIdToken } from '../../lib/firebase-admin.js';
let AuthService = class AuthService {
    db;
    constructor(db) {
        this.db = db;
    }
    buildAuthResponse(user) {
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
    async register(email, name, password) {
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
    async login(email, password) {
        const cleanEmail = normalizeEmail(email);
        const user = await this.db.user.findUnique({
            where: { email: cleanEmail },
        });
        if (!user || !user.password || !verifyPassword(password, user.password)) {
            throw new UnauthorizedException('Email atau password salah.');
        }
        return this.buildAuthResponse(user);
    }
    async loginWithFirebase(idToken) {
        const fbUser = await verifyFirebaseIdToken(idToken);
        if (!fbUser) {
            throw new UnauthorizedException('Token Firebase tidak valid atau kedaluwarsa.');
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
    async getProfile(userId) {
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
    async updateProfile(userId, name) {
        const user = await this.db.user.update({
            where: { id: userId },
            data: {
                name: name.trim(),
            },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                updatedAt: true,
            },
        });
        return user;
    }
    async changePassword(userId, currentPassword, newPassword) {
        const user = await this.db.user.findUnique({
            where: { id: userId },
        });
        if (!user || !user.password) {
            throw new BadRequestException('Akun ini menggunakan autentikasi eksternal tanpa password lokal.');
        }
        if (!verifyPassword(currentPassword, user.password)) {
            throw new UnauthorizedException('Password lama tidak sesuai.');
        }
        await this.db.user.update({
            where: { id: userId },
            data: {
                password: hashPassword(newPassword),
            },
        });
        return {
            message: 'Password berhasil diperbarui.',
        };
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map