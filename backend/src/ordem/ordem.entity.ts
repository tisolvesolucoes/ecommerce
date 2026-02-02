import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Ordem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('simple-json') // Armazena a lista de produtos como JSON
  produtos: { produtoId: number; quantity: number }[];

  @Column('decimal')
  total_order: number;

  @Column({ default: 'Pendente' })
  status: string; // 'Pendente', 'Concluído', 'Cancelado'
}
