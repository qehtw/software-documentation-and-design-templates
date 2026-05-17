import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from '@nestjs/core';
import { AppModule } from './presentation/app.module';
import { CsvReader } from "./csv/CsvReader";
import { Generate } from "./csv/generator";
import { DataImportService } from "./services/DataImportService";

const args = process.argv.slice(2);
const cmd = args[0];

async function main() {
  if (cmd === "generate") {
    const path = args[1] || "data/edx_data.csv";
    const rows = args[2] ? parseInt(args[2]) : 1200;
    Generate(path, rows);
    return;
  }

  if (cmd === "import") {
    const path = args[1] || "data/edx_data.csv";
    const app = await NestFactory.createApplicationContext(AppModule);
    const importer = app.get<any>('IDataImportService');
    await importer.importFromCsv(path);
    await app.close();
    console.log("Import done");
    return;
  }

  console.log("Usage: generate [path] [rows] | import [path]");
}

main().catch((e) => console.error(e));
