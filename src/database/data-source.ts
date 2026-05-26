import 'reflect-metadata';
import { DataSource } from 'typeorm';
import type { DataSourceOptions } from 'typeorm';
import type { SeederOptions } from 'typeorm-extension';
import * as dotenv from 'dotenv';

dotenv.config();

export const dataSourceOptions: DataSourceOptions & SeederOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  // These paths are for the TypeORM CLI (typeorm-ts-node-commonjs), which
  // compiles .ts on the fly. The NestJS runtime overrides them in app.module.ts
  // to use only the compiled dist/ output, avoiding duplicate-migration errors.
  entities: ['src/**/*.entity.ts'],
  migrations: ['src/database/migrations/*.ts'],
  seeds: ['src/database/seeders/*.ts'],
  factories: ['src/database/factories/*.ts'],
  // Explicit seed/factory entry points (used by typeorm-extension CLI)
  seedTracking: false,
  synchronize: process.env.TYPEORM_SYNCHRONIZE === 'true',
  logging: process.env.TYPEORM_LOGGING === 'true',
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
