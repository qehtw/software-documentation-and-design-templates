export interface IDataImportService {
  importFromCsv(path: string): Promise<void>;
}
