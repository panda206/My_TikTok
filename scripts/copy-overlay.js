const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "../src/overlay");
const distDir = path.join(__dirname, "../dist/overlay");

if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir, { recursive: true });
}

const files = ["index.html", "style.css"];

for (const file of files) {
    const src = path.join(srcDir, file);
    const dist = path.join(distDir, file);

    const content = fs.readFileSync(src, "utf-8");

    fs.writeFileSync(dist, content, "utf-8");

    console.log(`copied: ${file} (${content.length} bytes)`);
}

console.log("overlay copy DONE");