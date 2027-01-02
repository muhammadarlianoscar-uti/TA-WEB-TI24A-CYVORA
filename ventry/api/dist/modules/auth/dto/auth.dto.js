var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
export class RegisterDto {
    email;
    name;
    password;
}
__decorate([
    IsEmail({}, { message: 'Format email tidak valid.' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "email", void 0);
__decorate([
    IsString(),
    IsNotEmpty({ message: 'Nama lengkap wajib diisi.' }),
    MaxLength(80),
    __metadata("design:type", String)
], RegisterDto.prototype, "name", void 0);
__decorate([
    IsString(),
    MinLength(6, { message: 'Password minimal 6 karakter.' }),
    __metadata("design:type", String)
], RegisterDto.prototype, "password", void 0);
export class LoginDto {
    email;
    password;
}
__decorate([
    IsEmail({}, { message: 'Format email tidak valid.' }),
    __metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
__decorate([
    IsString(),
    IsNotEmpty({ message: 'Password wajib diisi.' }),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
export class FirebaseLoginDto {
    idToken;
}
__decorate([
    IsString(),
    IsNotEmpty({ message: 'ID token Firebase wajib diisi.' }),
    __metadata("design:type", String)
], FirebaseLoginDto.prototype, "idToken", void 0);
export class UpdateProfileDto {
    name;
}
__decorate([
    IsString(),
    IsNotEmpty({ message: 'Nama tidak boleh kosong.' }),
    MaxLength(80),
    __metadata("design:type", String)
], UpdateProfileDto.prototype, "name", void 0);
export class ChangePasswordDto {
    currentPassword;
    newPassword;
}
__decorate([
    IsString(),
    IsNotEmpty({ message: 'Password lama wajib diisi.' }),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "currentPassword", void 0);
__decorate([
    IsString(),
    MinLength(6, { message: 'Password baru minimal 6 karakter.' }),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "newPassword", void 0);
//# sourceMappingURL=auth.dto.js.map