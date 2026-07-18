import { Module } from '@nitrostack/core';
import { WalletGuardianTools } from './walletguardian.tools.js';

@Module({
  name: 'walletguardian',
  controllers: [WalletGuardianTools],
})
export class WalletGuardianModule {}