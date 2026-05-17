import { IOutputStrategy } from './IOutputStrategy';

export class ConsoleOutputStrategy implements IOutputStrategy {
  async send(record: any): Promise<void> {
    console.log(JSON.stringify(record, null, 2));
  }

  async sendBulk(records: any[]): Promise<void> {
    for (const r of records) {
      await this.send(r);
    }
  }
}
