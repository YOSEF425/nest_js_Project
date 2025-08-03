import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Shift } from './shifts.model';
import { CreationAttributes } from 'sequelize';
import { CreateShiftDto } from './shiftsDTO'
import * as jwt from 'jsonwebtoken';

// @Injectable()
// export class ShiftsService {
//   constructor(
//     @InjectModel(Shift)
//     private readonly shiftModel: typeof Shift,
//   ) {}

//   async createShift(data: CreateShiftDto): Promise<Shift> {
//   return this.shiftModel.create(data);
// }

// }

@Injectable()
export class ShiftsService{

   verifyToken(token: string){
      try{
         return jwt.verify(token,'dnne9ne83hw9')
      }catch(error){
         throw new Error("invalid token")
      }
   }

}
