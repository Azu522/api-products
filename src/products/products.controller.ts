import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // Crear producto
  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // Obtener todos
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // Buscar por nombre
  @Get('name/:name')
  findByName(@Param('name') name: string) {
    return this.productsService.findByName(name);
  }

  // Productos disponibles
  @Get('available')
  findAvailable() {
    return this.productsService.findAvailable();
  }

  // Buscar por precio
  @Get('price')
  findByPriceRange(
    @Query('min') min: number,
    @Query('max') max: number,
  ) {
    return this.productsService.findByPriceRange(
      Number(min),
      Number(max),
    );
  }

  // Restar stock
  @Patch('stock/:id')
  restarStock(
    @Param('id') id: number,
    @Body('cantidad') cantidad: number,
  ) {
    return this.productsService.decreaseStock(
      Number(id),
      cantidad,
    );
  }

  // Buscar por ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  // Actualizar
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return this.productsService.update(
      +id,
      updateProductDto,
    );
  }

  // Eliminar
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}