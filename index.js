import http from "http";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const myServer = http
  .createServer((req, res) => {
    let filePath = "";
    if (req.url === "/") {
      filePath = path.join(__dirname, "public", "index.html");
    } else if (req.url === "/about") {
      filePath = path.join(__dirname, "public", "about.html");
    } else if (req.url === "/contact-me") {
      filePath = path.join(__dirname, "public", "contact-me.html");
    } else {
      filePath = path.join(__dirname, "public", "404.html");
    }

    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Server Error");
        return;
      }

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(content);
    });
  })
  .listen(8080);
