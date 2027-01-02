import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

export class OrderItemInputDto {
  @IsString()
  @IsNotEmpty({ message: 'ID kategori tiket wajib diisi.' })
  ticketTierId: string;

  @Type(() => Number)
  @IsInt()
  @Min(1, { message: 'Jumlah minimal 1 tiket.' })
  @Max(10, { message: 'Maksimal 10 tiket per kategori.' })
  quantity: number;
}

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty({ message: 'ID acara wajib diisi.' })
  eventId: string;

  @IsString()
  @IsNotEmpty({ message: 'Nama pembeli wajib diisi.' })
  buyerName: string;

  @IsEmail({}, { message: 'Format email pembeli tidak valid.' })
  buyerEmail: string;

  @IsString()
  @Matches(/^[0-9+\-\s]{8,20}$/, { message: 'Format nomor telepon tidak valid.' })
  buyerPhone: string;

  @IsArray()
  @ArrayMinSize(1, { message: 'Pilih minimal 1 kategori tiket.' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];
}