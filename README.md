# nestjs-kafka-consumer

NestJS 기반 Kafka Consumer. topic `event` 구독 후 payload 처리.

- **v1.0.0** · Node 18+ · NestJS 9 · KafkaJS

## Tech

- NestJS, TypeScript
- Kafka (KafkaJS)
- Event-driven (EventPattern)

## 실행

```bash
yarn install
yarn start:local   # .env.local 필요
```

- Consumer: topic `event`
- Health: `GET http://localhost:3000`

## 환경변수

| 변수 | 설명 |
|------|------|
| `KAFKA_BROKERS` | broker 주소 (쉼표 구분) |
| `KAFKA_GROUP_ID` | consumer group (기본: nestjs-kafka-consumer) |
| `WEBHOOK_ERROR_URL` | 에러 webhook (선택) |
