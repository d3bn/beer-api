import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { dataSourceOptions } from './database/data-source';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { BeersModule } from './modules/beers/beers.module';
import { BookmarksModule } from './modules/bookmarks/bookmarks.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...dataSourceOptions,
        // Only use compiled dist/ paths at runtime.
        // The src/**/*.ts patterns in dataSourceOptions are for the TypeORM CLI
        // (which runs under ts-node). Loading raw .ts files in the NestJS
        // runtime causes a SyntaxError / ERR_INTERNAL_ASSERTION because Node
        // has no TypeScript require hook registered.
        entities: ['dist/**/*.entity.js'],
        migrations: ['dist/database/migrations/*.js'],
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    BeersModule,
    BookmarksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
