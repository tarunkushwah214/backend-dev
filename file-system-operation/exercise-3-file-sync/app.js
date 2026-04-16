const fs = require("fs");
const path = require("path");

const dir1 = "./folder1";
const dir2 = "./folder2";

if (!fs.existsSync(dir2)) {
  fs.mkdirSync(dir2);
}

const files = fs.readdirSync(dir1);

files.forEach(file => {
  const src = path.join(dir1, file);
  const dest = path.join(dir2, file);

  if (!fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied: ${file}`);
  }
});