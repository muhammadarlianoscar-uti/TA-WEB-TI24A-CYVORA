var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';
export class QueryEventsDto {
    search;
    category;
    city;
    featured;
    sort;
    page = 1;
    limit = 12;
}
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], QueryEventsDto.prototype, "search", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], QueryEventsDto.prototype, "category", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], QueryEventsDto.prototype, "city", void 0);
__decorate([
    IsOptional(),
    IsIn(['true', 'false']),
    __metadata("design:type", String)
], QueryEventsDto.prototype, "featured", void 0);
__decorate([
    IsOptional(),
    IsIn(['date_asc', 'date_desc', 'newest']),
    __metadata("design:type", String)
], QueryEventsDto.prototype, "sort", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], QueryEventsDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(50),
    __metadata("design:type", Number)
], QueryEventsDto.prototype, "limit", void 0);
//# sourceMappingURL=query-events.dto.js.map