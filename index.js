const fs = require("fs");
// const content = fs.readFileSync("textfile.txt", "utf-8");
fs.writeFileSync("textfile.txt", "I write");
fs.appendFileSync("textfile.txt", "writing more");
