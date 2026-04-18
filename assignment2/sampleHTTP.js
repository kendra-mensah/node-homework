const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];

  if (url === "/time") {
    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(
      JSON.stringify({
        time: new Date().toISOString(),
      }),
    );
  } else if (url === "/timePage") {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
      <!DOCTYPE html>
      <html>
        <body>
          <h1>Clock</h1>
          <button id="getTimeBtn">Get the Time</button>
          <p id="time"></p>
        </body>
      </html>
    `);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
  }
});

// IMPORTANT: required by test
server.listen(8000);

module.exports = server;
