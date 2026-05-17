export interface ICsvReader {
  read(path: string): AsyncGenerator<Record<string, string>>;
}
