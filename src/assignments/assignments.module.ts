import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table
export class Assignment extends Model {
  @Column({ type: DataType.INTEGER, primaryKey: true, autoIncrement: true })
  declare id: number;

  @Column(DataType.INTEGER)
  userId: number;

  @Column(DataType.INTEGER)
  shiftId: number;
}
