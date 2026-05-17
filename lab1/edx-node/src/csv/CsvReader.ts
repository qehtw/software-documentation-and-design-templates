import fs from "fs";
import csv from "csv-parser";
import { ICsvReader } from "../interfaces/ICsvReader";

export class CsvReader implements ICsvReader {
  async *read(path: string) {
    const stream = fs.createReadStream(path).pipe(csv());
    for await (const record of stream) {
      yield record as Record<string, string>;
    }
  }
}
