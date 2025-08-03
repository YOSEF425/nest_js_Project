import { IsInt, IsString, Min, IsNotEmpty, isString } from 'class-validator';


export class SignupDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @IsNotEmpty()
  id: string;

  @IsInt()
  @IsNotEmpty()
  password:string;
}


