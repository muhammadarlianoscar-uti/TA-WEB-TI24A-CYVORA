import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from '../../auth/auth.guards.js';
import { CurrentUser } from '../../auth/current-user.decorator.js';
import { SessionPayload } from '../../lib/session-token.js';
import {
  ChangePasswordDto,
  FirebaseLoginDto,
  LoginDto,
  RegisterDto,
  UpdateProfileDto,
} from './dto/auth.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(@Body() body: RegisterDto) {
    return this.authService.register(body.email, body.name, body.password);
  }

  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.password);
  }

  @Post('firebase')
  loginWithFirebase(@Body() body: FirebaseLoginDto) {
    return this.authService.loginWithFirebase(body.idToken);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@CurrentUser() user: SessionPayload) {
    return this.authService.getProfile(user.userId);
  }

  @Patch('me')
  @UseGuards(AuthGuard)
  updateProfile(@CurrentUser() user: SessionPayload, @Body() body: UpdateProfileDto) {
    return this.authService.updateProfile(user.userId, body.name);
  }

  @Patch('password')
  @UseGuards(AuthGuard)
  changePassword(@CurrentUser() user: SessionPayload, @Body() body: ChangePasswordDto) {
    return this.authService.changePassword(user.userId, body.currentPassword, body.newPassword);
  }
}