const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const host = "0.0.0.0";
const port = Number(process.env.PORT || 8000);
const indexPath = path.join(__dirname, "index.html");

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, `http://localhost:${port}`).pathname;

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed");
    return;
  }

  if (pathname !== "/" && pathname !== "/index.html") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  fs.createReadStream(indexPath).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Clef is running locally at http://localhost:${port}`);
  const addresses = Object.values(os.networkInterfaces()).flat().filter((item) => item && item.family === "IPv4" && !item.internal);
  for (const item of addresses) console.log(`Network link: http://${item.address}:${port}`);
  console.log("Devices must be on the same Wi-Fi or LAN. Press Ctrl+C to stop the server.");
});
