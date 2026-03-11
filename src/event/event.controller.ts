import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import { EventService } from './event.service';
import Webhook from '@root/libs/webhook';

@Controller('event')
export class EventController {
  constructor(private eventService: EventService) {}

  @EventPattern('event')
  async handleEvent(payload: unknown) {
    try {
      await this.eventService.process(payload);
    } catch (error) {
      console.error(error);
      const message = error instanceof Error ? error.stack : String(error);
      Webhook.send(message);
    }
  }
}
