const fs = require('fs');
const path = require('path');

const directoryToScan = path.join(__dirname, '..');
const excludeDirs = ['node_modules', '.git', '.vite', 'dist', 'scripts', '.gemini'];
const excludeFiles = ['package-lock.json', 'rebrand.js'];

// Counters
let filesScanned = 0;
let filesModified = 0;

function rebrand(text) {
  let newText = text.replace(/MakiOS/g, 'Predix');
  newText = newText.replace(/makios/g, 'predix');
  newText = newText.replace(/MAKIOS/g, 'PREDIX');
  return newText;
}

function processDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const relativePath = path.relative(directoryToScan, fullPath);

    if (excludeDirs.some(dir => relativePath.startsWith(dir)) || excludeFiles.includes(file)) {
      continue;
    }

    try {
      const stats = fs.statSync(fullPath);
      if (stats.isDirectory()) {
        processDirectory(fullPath);
      } else if (stats.isFile()) {
        processFile(fullPath);
      }
    } catch (e) {
      console.error(`Error processing ${fullPath}:`, e);
    }
  }
}

function processFile(filePath) {
  // Only process text files (basic check by extension)
  const ext = path.extname(filePath).toLowerCase();
  const allowedExts = ['.js', '.jsx', '.ts', '.tsx', '.json', '.html', '.md', '.css', '.bat', '.sh', '.env', ''];
  
  if (!allowedExts.includes(ext) && ext !== '') {
    return;
  }

  try {
    const content = fs.readFileSync(filePath, 'utf8');
    filesScanned++;

    const newContent = rebrand(content);

    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, 'utf8');
      console.log(`Updated: ${path.relative(directoryToScan, filePath)}`);
      filesModified++;
    }
  } catch (e) {
    // Might not be a text file, ignore
  }
}

console.log('Starting massive rebranding: MakiOS -> Predix...');
processDirectory(directoryToScan);

// Special case: Rename makiosBrain.js to predixBrain.js
const brainPath = path.join(directoryToScan, 'src', 'services', 'makiosBrain.js');
const newBrainPath = path.join(directoryToScan, 'src', 'services', 'predixBrain.js');
if (fs.existsSync(brainPath)) {
  fs.renameSync(brainPath, newBrainPath);
  console.log('Renamed: src/services/makiosBrain.js -> predixBrain.js');
}

console.log(`\nRebranding complete!`);
console.log(`Files scanned: ${filesScanned}`);
console.log(`Files modified: ${filesModified}`);
