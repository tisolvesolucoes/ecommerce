import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdensService } from './ordens.service';
import { OrdensController } from './ordens.controller';
import { Ordem } from './ordem.entity';
import { ProdutosModule } from '../produtos/produtos.module';

@Module({
  imports: [TypeOrmModule.forFeature([Ordem]), ProdutosModule],
  providers: [OrdensService],
  controllers: [OrdensController],
})
export class OrdensModule {}
