const fs = require("fs");
const path = require("path");

// Color mappings
const colorReplacements = [
  { old: "#0077B5", new: "#0066B2" }, // Primary brand blue
  { old: "#005582", new: "#004D8A" }, // Darker hover state
  { old: "#004466", new: "#003A70" }, // Darkest state
];

// Directories to search
const searchDirs = ["components", "app"];

function updateColorsInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, "utf8");
    let updated = false;

    colorReplacements.forEach(({ old, new: newColor }) => {
      if (content.includes(old)) {
        content = content.replace(
          new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
          newColor
        );
        updated = true;
      }
    });

    if (updated) {
      fs.writeFileSync(filePath, content, "utf8");
      console.log(`✓ Updated: ${filePath}`);
      return 1;
    }
    return 0;
  } catch (error) {
    console.error(`✗ Error updating ${filePath}:`, error.message);
    return 0;
  }
}

function walkDirectory(dir, fileCallback) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!file.startsWith(".") && file !== "node_modules") {
        walkDirectory(filePath, fileCallback);
      }
    } else if (stat.isFile() && /\.(jsx?|tsx?|css)$/.test(file)) {
      fileCallback(filePath);
    }
  });
}

console.log("🎨 Updating brand colors across the project...\n");

let totalUpdated = 0;
searchDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, "..", dir);
  if (fs.existsSync(fullPath)) {
    console.log(`📂 Searching in ${dir}/...`);
    walkDirectory(fullPath, (filePath) => {
      totalUpdated += updateColorsInFile(filePath);
    });
  }
});

console.log(
  `\n✨ Complete! Updated ${totalUpdated} files with correct LinkAssist brand colors.`
);
console.log(`   #0077B5 → #0066B2 (Primary)`);
console.log(`   #005582 → #004D8A (Hover)`);
console.log(`   #004466 → #003A70 (Dark)`);
