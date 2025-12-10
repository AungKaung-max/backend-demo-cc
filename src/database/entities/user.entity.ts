import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({
  tableName: 'users',
  timestamps: true,
})
export class UserEntity extends Model<UserEntity> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
//   id!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  email!: string;
}
