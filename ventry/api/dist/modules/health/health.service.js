var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
let HealthService = class HealthService {
    db;
    constructor(db) {
        this.db = db;
    }
    async checkSystemWithDogApi() {
        const eventCount = await this.db.event.count();
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) {
            throw new ServiceUnavailableException('Gagal terhubung ke Dog API eksternal.');
        }
        const dogData = await response.json();
        return {
            status: 'OK',
            service: 'Ventry Backend API',
            timestamp: new Date().toISOString(),
            database: {
                connected: true,
                seededEventsCount: eventCount,
            },
            externalApiCheck: {
                provider: 'Dog CEO API',
                status: dogData.status,
                sampleImageUrl: dogData.message,
            },
        };
    }
};
HealthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [typeof (_a = typeof DatabaseService !== "undefined" && DatabaseService) === "function" ? _a : Object])
], HealthService);
export { HealthService };
//# sourceMappingURL=health.service.js.map