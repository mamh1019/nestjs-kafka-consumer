import axios from 'axios';

export default class Webhook {
  public static send(message: string, url?: string): void {
    const hookUrl = url || process.env.WEBHOOK_ERROR_URL;
    if (!hookUrl || process.env.NODE_ENV === 'local') return;

    const body = {
      blocks: [{ type: 'section', text: { type: 'mrkdwn' as const, text: message } }],
    };

    axios
      .post(hookUrl, body, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 5000,
      })
      .catch((e) => {
        console.error('Webhook send failed:', e);
      });
  }
}
