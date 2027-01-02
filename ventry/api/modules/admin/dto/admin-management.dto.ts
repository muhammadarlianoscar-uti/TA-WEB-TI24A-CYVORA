import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama kategori wajib diisi.' })
  name: string;
}

export class UpdateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama kategori tidak boleh kosong.' })
  name: string;
}

export class UpdateUserRoleDto {
  @IsIn(['USER', 'STAFF', 'ADMIN'], { message: 'Peran harus USER, STAFF, atau ADMIN.' })
  role: 'USER' | 'STAFF' | 'ADMIN';
}

export class AdminUpdateOrderStatusDto {
  @IsIn(['PENDING', 'PAID', 'CANCELLED'])
  paymentStatus: 'PENDING' | 'PAID' | 'CANCELLED';
}

export class UpdateSiteSettingDto {
  @IsOptional() @IsString() @IsNotEmpty() siteName?: string;
  @IsOptional() @IsString() @IsNotEmpty() heroTitle?: string;
  @IsOptional() @IsString() @IsNotEmpty() heroTagline?: string;
}