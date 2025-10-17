import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getRoot(): string {
    return 'Bienvenido a mi API NestJS!';
  }

  @Get('hello')
  getHello(): string {
    return 'Hola Mundo desde NestJS ';
  }

  @Get('greet')
  getGreet(): string {
    return 'saludos desde NestJS';
  }
}


