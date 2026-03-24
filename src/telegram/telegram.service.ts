// telegram.service.ts
import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class TelegramService {

  async enviarMensaje(mensaje: string) {

    const BOT_TOKEN = process.env.TELEGRAM_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    await axios.post(url, {
      chat_id: CHAT_ID,
      text: mensaje,
      parse_mode: "Markdown"
    });

  }

}