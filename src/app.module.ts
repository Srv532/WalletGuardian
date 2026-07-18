import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { WalletGuardianModule } from './modules/walletguardian/walletguardian.module.js';
import { SystemHealthCheck } from './health/system.health.js';

/**
 * Root Application Module
 */
@McpApp({
  module: AppModule,
  server: {
    name: 'walletguardian-server',
    version: '1.0.0'
  },
  logging: {
    level: 'info'
  }
})
@Module({
  name: 'app',
  description: 'Root application module',
  imports: [
    ConfigModule.forRoot(),
    WalletGuardianModule
  ],
  providers: [
    SystemHealthCheck,
  ]
})
export class AppModule {}