import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './signupDTO';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

@Post('signup')
signUpSoldier(@Body() signupDto: SignupDto) {
  return this.authService.signUp(signupDto.name, signupDto.id, signupDto.password, 'soldier');
}

@Post('signup/commander')
signUpCommander(@Body() signupDto: SignupDto) {
  return this.authService.signUp(signupDto.name, signupDto.id, signupDto.password, 'commander');
}

}