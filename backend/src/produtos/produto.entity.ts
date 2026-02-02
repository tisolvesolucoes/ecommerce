import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Produto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  category: string;

  @Column()
  description: string;

  @Column('decimal')
  price: number;

  @Column()
  quantidade: number;

  @Column({ nullable: true })
  imageUrl: string;
}
