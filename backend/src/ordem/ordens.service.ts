import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ordem } from './ordem.entity';
import { ProdutosService } from '../produtos/produtos.service';

@Injectable()
export class OrdensService {
  constructor(
    @InjectRepository(Ordem)
    private ordensRepository: Repository<Ordem>,
    private produtosService: ProdutosService, // Injeção de dependência entre módulos
  ) {}

  async create(ordemData: Partial<Ordem>): Promise<Ordem> {
    // 1. Verificar estoque
    if (ordemData.produtos) {
      for (const item of ordemData.produtos) {
        const produto = await this.produtosService.findOne(item.produtoId);
        if (!produto) {
          throw new BadRequestException(
            `Produto ${item.produtoId} não encontrado.`,
          );
        }
        if (produto.quantidade < item.quantity) {
          throw new BadRequestException(
            `Estoque insuficiente para o produto: ${produto.name}`,
          );
        }
      }
    }

    // 2. Se o status for concluído, baixar estoque
    if (ordemData.status === 'Concluído' && ordemData.produtos) {
      for (const item of ordemData.produtos) {
        const produto = await this.produtosService.findOne(item.produtoId);
        if (produto) {
          await this.produtosService.update(produto.id, {
            quantidade: produto.quantidade - item.quantity,
          });
        }
      }
    }

    return this.ordensRepository.save(ordemData);
  }

  findAll(): Promise<Ordem[]> {
    return this.ordensRepository.find();
  }
}
