const fs = require("fs");
const path = require("path");

const dirPath = path.join(__dirname, "sample-files");
const filePath = path.join(dirPath, "sample.txt");
const content = "Hello, async world!";

// -------------------------------
// STEP 1: Create file programmatically
// -------------------------------
fs.mkdirSync(dirPath, { recursive: true });
fs.writeFileSync(filePath, content);

// -------------------------------
// CALLBACK VERSION + CALLBACK HELL (in comments)
// -------------------------------

/*
Callback Hell Example:

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) throw err;
  console.log("Callback read:", data);

  fs.readFile(filePath, "utf8", (err2, data2) => {
    if (err2) throw err2;
    console.log("Callback read again:", data2);

    fs.readFile(filePath, "utf8", (err3, data3) => {
      if (err3) throw err3;
      console.log("Callback read again:", data3);
    });
  });
});
*/

// Proper callback version (single read)
fs.readFile(filePath, "utf8", (err, data) => {
  if (err) return console.error(err);
  console.log("Callback read:", data);
});

// -------------------------------
// PROMISE VERSION
// -------------------------------
fs.promises
  .readFile(filePath, "utf8")
  .then((data) => {
    console.log("Promise read:", data);
  })
  .catch((err) => {
    console.error("Promise error:", err);
  });

// -------------------------------
// ASYNC / AWAIT VERSION + TRY/CATCH
// -------------------------------
async function readFileAsync() {
  try {
    const data = await fs.promises.readFile(filePath, "utf8");
    console.log("Async/Await read:", data);
  } catch (err) {
    console.error("Async/Await error:", err);
  }
}

readFileAsync();
