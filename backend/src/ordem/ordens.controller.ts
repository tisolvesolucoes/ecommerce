import { Controller, Get, Post, Body } from '@nestjs/common';
import { OrdensService } from './ordens.service';
import { Ordem } from './ordem.entity';

@Controller('ordens')
export class OrdensController {
  constructor(private readonly ordensService: OrdensService) {}
  @Post()
  create(@Body() ordem: Ordem) {
    return this.ordensService.create(ordem);
  }

  @Get()
  findAll() {
    return this.ordensService.findAll();
  }
}
