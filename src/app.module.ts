import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JwtModule } from '@nestjs/jwt';
import { SequelizeModule } from '@nestjs/sequelize';
import { Assignment } from './assignments/assignment.model';
import {User} from './users/users.model';
import { Shift } from './shifts/shifts.model';
import { AuthModule } from './auth/auth.module';
import { ShiftsModule } from './shifts/shifts.module';


@Module({
  imports: [
    AuthModule,
    ShiftsModule,
    JwtModule,
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'nestjs',
      autoLoadModels: true,
      synchronize:true
    }),
    SequelizeModule.forFeature([Assignment, User, Shift]) 
  ],
  
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
