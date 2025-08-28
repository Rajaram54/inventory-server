// src/update-db.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ConfigService } from '@nestjs/config';
import { Client } from 'pg';
import * as fs from 'fs';
import * as path from 'path';

async function runSqlUpdates(configService: ConfigService) {
  const client = new Client({
      host: configService.get<string>('DB_HOST'),
      port: configService.get<number>('DB_PORT'),
      user: configService.get<string>('DB_USER_NAME'),
      password: configService.get<string>('DB_PASSWORD'),
      database: configService.get<string>('DB_DATABASE'),
  });

  await client.connect();

  const sqlDir = path.join(__dirname, './sql');
  const files = fs.readdirSync(sqlDir)
    .filter(file => file.endsWith('.sql'))
    .sort();

  for (const file of files) {
    const filePath = path.join(sqlDir, file);
    const sql = fs.readFileSync(filePath, 'utf-8');
    console.log(`Running ${file}...`);
    await client.query(sql);
  }

  await client.end();
  console.log('✅ All SQL scripts executed.');
}

async function bootstrap() {
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const configService = appContext.get(ConfigService);

  await runSqlUpdates(configService);

  await appContext.close();
}

bootstrap();
