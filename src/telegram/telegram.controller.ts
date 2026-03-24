// telegram.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { TelegramService } from './telegram.service';

@Controller('telegram')
export class TelegramController {

  constructor(private telegramService: TelegramService) {}

  @Post('pedido')
  async enviarPedido(@Body() body: any) {

    await this.telegramService.enviarMensaje(body.mensaje);

    return { ok: true };

  }

}