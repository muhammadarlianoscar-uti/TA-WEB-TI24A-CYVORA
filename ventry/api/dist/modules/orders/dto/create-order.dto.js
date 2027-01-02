var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsEmail, IsInt, IsNotEmpty, IsString, Matches, Max, Min, ValidateNested, } from 'class-validator';
export class OrderItemInputDto {
    ticketTierId;
    quantity;
}
__decorate([
    IsString(),
    IsNotEmpty({ message: 'ID kategori tiket wajib diisi.' }),
    __metadata("design:type", String)
], OrderItemInputDto.prototype, "ticketTierId", void 0);
__decorate([
    Type(() => Number),
    IsInt(),
    Min(1, { message: 'Jumlah minimal 1 tiket.' }),
    Max(10, { message: 'Maksimal 10 tiket per kategori.' }),
    __metadata("design:type", Number)
], OrderItemInputDto.prototype, "quantity", void 0);
export class CreateOrderDto {
    eventId;
    buyerName;
    buyerEmail;
    buyerPhone;
    items;
}
__decorate([
    IsString(),
    IsNotEmpty({ message: 'ID acara wajib diisi.' }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "eventId", void 0);
__decorate([
    IsString(),
    IsNotEmpty({ message: 'Nama pembeli wajib diisi.' }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "buyerName", void 0);
__decorate([
    IsEmail({}, { message: 'Format email pembeli tidak valid.' }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "buyerEmail", void 0);
__decorate([
    IsString(),
    Matches(/^[0-9+\-\s]{8,20}$/, { message: 'Format nomor telepon tidak valid.' }),
    __metadata("design:type", String)
], CreateOrderDto.prototype, "buyerPhone", void 0);
__decorate([
    IsArray(),
    ArrayMinSize(1, { message: 'Pilih minimal 1 kategori tiket.' }),
    ValidateNested({ each: true }),
    Type(() => OrderItemInputDto),
    __metadata("design:type", Array)
], CreateOrderDto.prototype, "items", void 0);
//# sourceMappingURL=create-order.dto.js.map