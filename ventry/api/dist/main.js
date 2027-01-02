import 'reflect-metadata';
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { GlobalExceptionFilter } from './errors.js';
async function bootstrap() {
    const port = Number(process.env.PORT) || 3000;
    const app = await NestFactory.create(AppModule);
    app.enableCors({
        origin: true,
        credentials: true,
    });
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        transform: true,
    }));
    app.useGlobalFilters(new GlobalExceptionFilter());
    await app.listen(port);
    console.log(`Server Backend Ventry berjalan di http://localhost:${port}/api`);
}
bootstrap().catch((error) => {
    console.error('Gagal menjalankan Backend Ventry:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map