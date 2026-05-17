import { IOutputStrategy } from './IOutputStrategy';

export class KafkaOutputStrategy implements IOutputStrategy {
  private producer: any | null = null;
  private topic: string;

  constructor(brokers: string[], topic: string) {
    this.topic = topic;
    this.brokers = brokers;
  }

  private brokers: string[];

  private async init(brokers: string[]) {
    if (this.producer) return;
    let Kafka: any;
    try {
      // require dynamically so project can work without kafkajs installed
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      Kafka = require('kafkajs').Kafka;
    } catch (e) {
      throw new Error('kafkajs is not installed. Run `npm install kafkajs` to enable Kafka output.');
    }
    const kafka = new Kafka({ brokers });
    const producer = kafka.producer();
    await producer.connect();
    this.producer = producer;
  }

  private async ensureProducer(): Promise<void> {
    try {
      await this.init(this.brokers);
    } catch (e: any) {
      console.error('Kafka init error:', e.message || e);
      throw e;
    }
  }

  async send(record: any): Promise<void> {
    await this.ensureProducer();
    if (!this.producer) throw new Error('Kafka producer not initialized');
    await this.producer.send({
      topic: this.topic,
      messages: [{ value: JSON.stringify(record) }],
    });
  }

  async sendBulk(records: any[]): Promise<void> {
    await this.ensureProducer();
    if (!this.producer) throw new Error('Kafka producer not initialized');
    const messages = records.map((r) => ({ value: JSON.stringify(r) }));
    await this.producer.send({ topic: this.topic, messages });
  }
}
