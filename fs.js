const fs = require('fs');
const path = require('path');


function writeFile(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}


function readFile(file) {
  return fs.readFileSync(file, 'utf8');
}


function updateFile(file, data) {
  fs.writeFileSync(file, data, 'utf8');
}


function clearFile(file) {
  fs.writeFileSync(file, '', 'utf8');
}


function cleanNoise(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/[0-9]/g, '').toLowerCase();
  fs.writeFileSync(file, content, 'utf8');
}


function copyFile(src, dest) {
  fs.copyFileSync(src, dest);
}


function createDir(dir) {
  fs.mkdirSync(dir);
}


function removeDir(dir) {
  fs.rmdirSync(dir, { recursive: true });
}


function listFiles(dir) {
  return fs.readdirSync(dir).filter(f => f !== 'node_modules');
}


function clearProject(dir) {
  fs.readdirSync(dir).forEach(f => {
    if (f !== 'node_modules') {
      fs.rmSync(path.join(dir, f), { recursive: true, force: true });
    }
  });
}

module.exports = { writeFile, readFile, updateFile, clearFile, cleanNoise, copyFile, createDir, removeDir, listFiles, clearProject };
