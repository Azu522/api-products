import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';

@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository(Product)
    private userRepository: Repository<Product>,
  ) {}

  // Crear producto
  async create(createProductDto: CreateProductDto) {
    const product = this.userRepository.create(createProductDto);

    await this.userRepository.save(product);

    return product;
  }

  // Obtener todos los productos
  findAll(): Promise<Product[]> {
    return this.userRepository.find();
  }

  // Obtener producto por ID
  findOne(id: number) {
    return this.userRepository.findOneBy({ id });
  }

  // Actualizar producto
  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.userRepository.findOneBy({ id });

    if (!product) {
      return { message: 'Producto no encontrado' };
    }

    Object.assign(product, updateProductDto);

    await this.userRepository.save(product);

    return product;
  }

  // Eliminar producto
  async remove(id: number) {
    const product = await this.userRepository.findOneBy({ id });

    if (!product) {
      return { message: 'Producto no encontrado' };
    }

    await this.userRepository.remove(product);

    return { message: 'Producto eliminado correctamente' };
  }

  // Buscar por nombre
  findByName(name: string) {
    return this.userRepository.find({
      where: { name },
    });
  }

  // Productos con stock disponible
  async findAvailable() {
    const products = await this.userRepository.find();

    return products.filter(product => product.stock > 0);
  }

  // Buscar por rango de precio
  async findByPriceRange(min: number, max: number) {
    return this.userRepository.find({
      where: {
        price: Between(min, max),
      },
    });
  }

  // Obtener solo precio y stock
  findPriceStock() {
    return this.userRepository.find({
      select: {
        price: true,
        stock: true,
      },
    });
  }

  // Restar stock
  async decreaseStock(id: number, quantity: number) {
    const product = await this.userRepository.findOneBy({ id });

    if (!product) {
      return { message: 'Producto no encontrado' };
    }

    if (product.stock < quantity) {
      return { message: 'Stock insuficiente' };
    }

    product.stock -= quantity;

    await this.userRepository.save(product);

    return product;
  }
}

