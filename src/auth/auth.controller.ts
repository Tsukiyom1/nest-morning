import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { Request } from 'express';
import { LoginDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}

  @Post('login')
  async signIn(@Body() dto: LoginDto) {
    return this.service.login(dto);
  }

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.service.register(dto);
  }
}
