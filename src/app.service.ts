import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvVars } from './config/env.validation.js';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService<EnvVars, true>) {}

  getInfo() {
    return {
      shop: this.configService.get('SHOP_NAME', { infer: true }),
      currency: this.configService.get('CURRENCY', { infer: true }),
      environment: this.configService.get('NODE_ENV', { infer: true }),
      status: 'ok',
    };
  }
}
