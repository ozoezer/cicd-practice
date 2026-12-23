const http = require("node:http");

// Use the port the environment gives us, or 3000 if there isn't one.
const port = process.env.PORT || 3000;

const server = http.createServer((request, response) => {
  response.writeHead(200, { "Content-Type": "text/html" });
  response.end("<h1>Richie deployed this by hand!p</h1>");
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

module.exports = server;
