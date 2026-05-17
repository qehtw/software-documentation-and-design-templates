import fs from "fs";
import "dotenv/config";
import { createObjectCsvWriter } from "csv-writer";
import faker from "faker";
import { dirname } from "path";

const makeRow = () => {
  const username = faker.internet.userName();
  return {
    username,
    email: faker.internet.email(username),
    courseTitle: faker.company.catchPhrase(),
    courseDesc: faker.lorem.sentence(),
    durationDays: String(faker.datatype.number({ min: 1, max: 90 })),
    enrolledAt: faker.date.past(2).toISOString(),
    progress: String(faker.datatype.number({ min: 0, max: 100 })),
  };
};

export function Generate(path: string = "data/edx_data.csv", rows = 1200) {
  const dir = path.split("/").slice(0, -1).join("/");
  if (dir && !fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const csvWriter = createObjectCsvWriter({
    path,
    header: [
      { id: "username", title: "username" },
      { id: "email", title: "email" },
      { id: "courseTitle", title: "courseTitle" },
      { id: "courseDesc", title: "courseDesc" },
      { id: "durationDays", title: "durationDays" },
      { id: "enrolledAt", title: "enrolledAt" },
      { id: "progress", title: "progress" },
    ],
  });

  const records = [] as any[];
  for (let i = 0; i < rows; i++) records.push(makeRow());

  csvWriter.writeRecords(records).then(() => {
    console.log(`Wrote ${rows} rows to ${path}`);
  });
}

if (typeof require !== "undefined" && require.main === module) {
  const pathArg = process.argv[2] || "data/edx_data.csv";
  const rowsArg = process.argv[3] ? parseInt(process.argv[3]) : 1200;
  Generate(pathArg, rowsArg);
}
