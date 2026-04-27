import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiKeyGuard } from './common/guard/api-key.guard';

@Controller('gets')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @UseGuards(ApiKeyGuard)
  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }
}
