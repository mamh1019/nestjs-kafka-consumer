import { Injectable } from '@nestjs/common';

@Injectable()
export class EventService {
  async process(payload: unknown): Promise<void> {
    if (process.env.NODE_ENV === 'local') {
      console.log(JSON.stringify(payload));
    }

    // payload 처리 로직
    // 예: DB 저장, 외부 API 호출 등
  }
}
