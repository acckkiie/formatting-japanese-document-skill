// すべてのカスタムルールを読み込む
const fs = require("fs");
const path = require("path");

const rulesDir = __dirname;
fs.readdirSync(rulesDir)
  .filter((file) => file.endsWith(".js") && file !== "index.js")
  .forEach((file) => {
    require(path.join(rulesDir, file));
  });
