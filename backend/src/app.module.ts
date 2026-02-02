import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProdutosModule } from './produtos/produtos.module';
import { OrdensModule } from './ordem/ordens.module';
import { Produto } from './produtos/produto.entity';
import { Ordem } from './ordem/ordem.entity';
import { LoggerMiddleware } from './logger.middleware';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite', // Cria um arquivo de banco local
      entities: [Produto, Ordem],
      synchronize: true, // Cria as tabelas automaticamente (apenas para dev)
    }),
    ProdutosModule,
    OrdensModule,
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
