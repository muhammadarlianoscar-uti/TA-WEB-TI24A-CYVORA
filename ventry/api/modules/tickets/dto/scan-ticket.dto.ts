import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ScanTicketDto {
  @IsString()
  @IsNotEmpty({ message: 'Kode QR tiket wajib diisi.' })
  ticketCode: string;
}

export class TicketQueryDto {
  @IsOptional()
  @IsIn(['VALID', 'USED', 'CANCELLED'])
  status?: 'VALID' | 'USED' | 'CANCELLED';

  @IsOptional()
  @IsString()
  email?: string;
}