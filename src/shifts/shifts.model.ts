import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Assignment } from '../assignments/assignment.model';

@Table({ tableName: 'shifts' })
export class Shift extends Model<Shift> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  declare id: number;

  @Column(DataType.DATE)
  startTime: Date;

  @Column(DataType.DATE)
  endTime: Date;

  @Column(DataType.STRING)
  location: string;

  @HasMany(() => Assignment)
  assignments: Assignment[];
}
