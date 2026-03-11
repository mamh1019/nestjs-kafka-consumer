import { KafkaOptions, Transport } from '@nestjs/microservices';
import { logLevel } from 'kafkajs';
import { v4 as uuidv4 } from 'uuid';

export const KafkaConfig: KafkaOptions = {
  transport: Transport.KAFKA,
  options: {
    client: {
      clientId: `consumer-${uuidv4()}`,
      brokers: process.env.KAFKA_BROKERS?.split(',').filter(Boolean) ?? [],
      logLevel: logLevel.ERROR,
      retry: {
        retries: 3,
      },
    },
    consumer: {
      groupId: process.env.KAFKA_GROUP_ID || 'nestjs-kafka-consumer',
    },
    subscribe: {
      fromBeginning: false,
    },
  },
};
