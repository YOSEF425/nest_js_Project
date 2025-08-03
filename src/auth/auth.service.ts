import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../users/users.model';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService,
   @InjectModel(User) private userModel: typeof User
 ) {}

  async signUp(name: string, email: string, password: string, role: string) {
    const hashedPassword = await this.hash(password);

    const user = await this.userModel.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    const payload = { id: user.id, role: user.role, name: user.name };
    const token = this.jwtService.sign(payload);

    return { token };
  }

  async hash(password:string): Promise<string>{
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(password, salt);
  }


  

  

}
