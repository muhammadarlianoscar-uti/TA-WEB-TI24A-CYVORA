import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Format email tidak valid.' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama lengkap wajib diisi.' })
  @MaxLength(80)
  name: string;

  @IsString()
  @MinLength(6, { message: 'Password minimal 6 karakter.' })
  password: string;
}

export class LoginDto {
  @IsEmail({}, { message: 'Format email tidak valid.' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Password wajib diisi.' })
  password: string;
}

export class FirebaseLoginDto {
  @IsString()
  @IsNotEmpty({ message: 'ID token Firebase wajib diisi.' })
  idToken: string;
}

export class UpdateProfileDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong.' })
  @MaxLength(80)
  name: string;
}

export class ChangePasswordDto {
  @IsString()
  @IsNotEmpty({ message: 'Password lama wajib diisi.' })
  currentPassword: string;

  @IsString()
  @MinLength(6, { message: 'Password baru minimal 6 karakter.' })
  newPassword: string;
}