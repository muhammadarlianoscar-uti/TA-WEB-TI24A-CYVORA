import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

@Injectable()
export class HealthService {
  constructor(private db: DatabaseService) {}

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
}