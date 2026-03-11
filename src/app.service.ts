import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getEnv(): string {
    return process.env.NODE_ENV ?? 'development';
  }
}
