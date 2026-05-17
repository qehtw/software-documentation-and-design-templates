export interface IOutputStrategy {
  send(record: any): Promise<void>;
  sendBulk(records: any[]): Promise<void>;
}
