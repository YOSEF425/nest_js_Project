import { Controller, Post, Body, Headers,Req, UnauthorizedException } from '@nestjs/common';
import { ShiftsService } from './shifts.service';
import * as jwt from 'jsonwebtoken';
import { CreateShiftDto } from './shiftsDTO'


@Controller('addShift')
export class ShiftsController {
  constructor(private readonly shifts: ShiftsService) {}

  @Post()
  async createShift(@Req() req: Request) {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid Authorization header');
    }

    const token = authHeader.split(' ')[1]; // Extract token from "Bearer <token>"
    const payload = this.shifts.verifyToken(token) as jwt.JwtPayload;

    if (payload.role === 'soldier') {
      return 'Only commander can add shifts';
    }

    return 'Shift added successfully';
  }
}

