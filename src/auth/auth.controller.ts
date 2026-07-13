import { Controller, Get, UseGuards } from '@nestjs/common';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { CurrentFirebaseUser } from './current-firebase-user.decorator';
import { FirebaseAuthGuard } from './firebase-auth.guard';

interface FirebaseProfileResponse {
  uid: string;
  email: string | undefined;
  emailVerified: boolean;
}

@Controller('auth')
export class AuthController {
  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  getProfile(
    @CurrentFirebaseUser() user: DecodedIdToken,
  ): FirebaseProfileResponse {
    return {
      uid: user.uid,
      email: user.email,
      emailVerified: user.email_verified ?? false,
    };
  }
}
