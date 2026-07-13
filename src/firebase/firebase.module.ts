import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import type { App as FirebaseApp } from 'firebase-admin/app';
import { FIREBASE_ADMIN } from './firebase.constants';

@Module({
  providers: [
    {
      provide: FIREBASE_ADMIN,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): FirebaseApp => {
        process.env.GOOGLE_APPLICATION_CREDENTIALS =
          configService.getOrThrow<string>('GOOGLE_APPLICATION_CREDENTIALS');

        const existingApp = getApps()[0];
        return (
          existingApp ??
          initializeApp({
            credential: applicationDefault(),
          })
        );
      },
    },
  ],
  exports: [FIREBASE_ADMIN],
})
export class FirebaseModule {}
