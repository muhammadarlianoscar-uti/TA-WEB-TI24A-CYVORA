import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class TicketTierDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama tier tiket wajib diisi.' })
  name: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  price: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  quota: number;
}

export class UpdateTicketTierDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  price?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  quota?: number;
}

export class CreateEventDto {
  @IsString()
  @IsNotEmpty({ message: 'Judul acara wajib diisi.' })
  title: string;

  @IsString()
  @IsNotEmpty({ message: 'Deskripsi wajib diisi.' })
  description: string;

  @IsString()
  @IsNotEmpty({ message: 'Lokasi venue wajib diisi.' })
  venue: string;

  @IsString()
  @IsNotEmpty({ message: 'Kota wajib diisi.' })
  city: string;

  @IsDateString({}, { message: 'Format tanggal acara harus ISO 8601.' })
  eventDate: string;

  @IsOptional()
  @IsString()
  posterUrl?: string;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;

  @IsString()
  @IsNotEmpty({ message: 'Kategori acara wajib dipilih.' })
  categoryId: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TicketTierDto)
  tiers?: TicketTierDto[];
}

export class UpdateEventDto {
  @IsOptional() @IsString() @IsNotEmpty() title?: string;
  @IsOptional() @IsString() @IsNotEmpty() description?: string;
  @IsOptional() @IsString() @IsNotEmpty() venue?: string;
  @IsOptional() @IsString() @IsNotEmpty() city?: string;
  @IsOptional() @IsDateString() eventDate?: string;
  @IsOptional() @IsString() posterUrl?: string;
  @IsOptional() @IsBoolean() isFeatured?: boolean;
  @IsOptional() @IsString() categoryId?: string;
}

export class UpdateEventStatusDto {
  @IsIn(['DRAFT', 'PUBLISHED', 'ARCHIVED'])
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
}