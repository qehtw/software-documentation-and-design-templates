import { IOutputStrategy } from './IOutputStrategy';
import { ConsoleOutputStrategy } from './consoleOutput';
import { KafkaOutputStrategy } from './kafkaOutput';

export function createStrategyFromEnv(): IOutputStrategy {
  const target = process.env.OUTPUT_TARGET || 'console';
  if (target === 'kafka') {
    const brokersEnv = process.env.KAFKA_BROKERS || 'localhost:9092';
    const topic = process.env.KAFKA_TOPIC || 'edx-output';
    const brokers = brokersEnv.split(',').map((s) => s.trim());
    return new KafkaOutputStrategy(brokers, topic);
  }
  return new ConsoleOutputStrategy();
}
