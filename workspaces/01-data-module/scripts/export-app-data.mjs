import { exportAppData } from "../src/exportAppData.mjs";

const outputPath =
  process.argv[2] ?? "workspaces/01-data-module/dist/app-data.json";

const data = await exportAppData({ outputPath });

console.log(`source ${data.source}`);
console.log(`festivals ${data.festivals.length}`);
console.log(`relatedContents ${data.relatedContents.length}`);
console.log(`output ${outputPath}`);

