import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as Joi from 'joi';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createTypeOrmOptions } from './config/typeorm.config';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import UserModule from './users/user.module';
import TaskModule from './tasks/task.module';
import AppController from './app.controller';

@Module({
  imports: [
    // --- Config Module ---
    // Reads environment variables
    // Registers ConfigService provider
    // Merges config factory files
    ConfigModule.forRoot({ 
      isGlobal: true,
      load: [databaseConfig, appConfig],
      validationSchema: Joi.object({
        database: {
          // Fields with default values
          DB_HOST: Joi.string().default("localhost"),
          DB_PORT: Joi.number().default(3306),
          DB_NAME: Joi.string().default("todo_nest"),

          // Required fields
          DB_USER: Joi.string().required(),
          DB_PASSWORD: Joi.string().allow("").required(),
        },

        app: {
          jwtSecret: Joi.string().required(),
          logLevel: Joi.string().default("info"),
          nodeEnv: Joi.string().default("development"),
        }
      }).required(),
    }),

    // --- TypeORM Module ---
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        // Check if database config factory has been created
        const dbConfig = config.get("database");
        if (!dbConfig) {
          throw new Error("Database configuration is missing");
        }

        return createTypeOrmOptions(dbConfig);
      },
    }),

    // --- User Module ---
    UserModule,

    // --- Task Module ---
    TaskModule,
  ],

  controllers: [AppController],
})
export class AppModule {};
