const os = require("os");
const path = require("path");
const fs = require("fs");

const sampleFilesDir = path.join(__dirname, "sample-files");
if (!fs.existsSync(sampleFilesDir)) {
  fs.mkdirSync(sampleFilesDir, { recursive: true });
}

// -------------------------------
// 1. OS MODULE DEMO
// -------------------------------
console.log("Platform:", os.platform());

console.log("CPU Info:", os.cpus()[0].model);

console.log("Total Memory:", os.totalmem());
console.log("Free Memory:", os.freemem());

// -------------------------------
// 2. PATH MODULE DEMO
// -------------------------------
const joinedPath = path.join(__dirname, "sample-files", "demo.txt");
console.log("Joined Path:", joinedPath);

// -------------------------------
// 3. FS PROMISES: WRITE + READ demo.txt
// -------------------------------
const demoFilePath = path.join(__dirname, "sample-files", "demo.txt");

async function writeAndReadDemo() {
  try {
    await fsp.writeFile(demoFilePath, "Hello from demo file!");
    const data = await fsp.readFile(demoFilePath, "utf8");

    console.log("Demo File Read:", data);
  } catch (err) {
    console.error("Error with demo file:", err);
  }
}

writeAndReadDemo();

// -------------------------------
// 4. CREATE LARGE FILE (100 LINES)
// -------------------------------
const largeFilePath = path.join(__dirname, "sample-files", "largefile.txt");

function createLargeFile() {
  let content = "";

  for (let i = 1; i <= 100; i++) {
    content += `Line ${i}: This is a sample line for large file testing.\n`;
  }

  fs.writeFileSync(largeFilePath, content);
}

createLargeFile();

// -------------------------------
// 5. READ LARGE FILE USING STREAM
// -------------------------------
const stream = fs.createReadStream(largeFilePath, {
  encoding: "utf8",
  highWaterMark: 1024, // 1KB chunks
});

stream.on("data", (chunk) => {
  console.log("Chunk preview:", chunk.slice(0, 40));
});

stream.on("end", () => {
  console.log("Finished reading large file with streams.");
});

stream.on("error", (err) => {
  console.error("Stream error:", err);
});
