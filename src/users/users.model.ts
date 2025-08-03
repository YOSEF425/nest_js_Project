import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Assignment } from '../assignments/assignment.model';
interface UserCreationAttributes {
  name: string;
  email: string;
  password: string;
  role: string;
}

@Table({ tableName: 'users' })
export class User extends Model<User, UserCreationAttributes> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: number;

  @Column(DataType.STRING)
  name: string;

  @Column(DataType.STRING)
  email: string;

  @Column(DataType.STRING)
  password: string;

  @Column(DataType.STRING)
  role: string;

  @HasMany(() => Assignment)
  assignments: Assignment[];
}
