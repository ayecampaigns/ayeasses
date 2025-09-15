#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const config = require('./build.config.js');

console.log('🚀 Building backend for production...');

// Create dist directory
const distDir = path.join(__dirname, config.buildDir);
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

// Helper function to copy files/directories
function copyItem(src, dest) {
  const srcPath = path.join(__dirname, src);
  const destPath = path.join(distDir, dest);
  
  if (!fs.existsSync(srcPath)) {
    console.log(`⚠️  Skipping ${src} (not found)`);
    return;
  }
  
  if (fs.statSync(srcPath).isDirectory()) {
    fs.mkdirSync(destPath, { recursive: true });
    const items = fs.readdirSync(srcPath);
    items.forEach(item => {
      copyItem(path.join(src, item), path.join(dest, item));
    });
  } else {
    fs.copyFileSync(srcPath, destPath);
  }
  console.log(`✅ Copied ${src}`);
}

// Copy included files and directories
config.include.forEach(item => {
  copyItem(item, item);
});

// Create production package.json
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
const prodPackageJson = {
  ...packageJson,
  scripts: {
    start: 'node server.js'
  },
  devDependencies: {}
};

fs.writeFileSync(
  path.join(distDir, 'package.json'),
  JSON.stringify(prodPackageJson, null, 2)
);

// Create production environment file
const envContent = Object.entries(config.production)
  .map(([key, value]) => `${key}=${value}`)
  .join('\n');
fs.writeFileSync(path.join(distDir, '.env.production'), envContent);

console.log('✅ Backend build completed successfully!');
console.log(`📦 Production files are in the ${config.buildDir}/ directory`);
console.log('🚀 Run "npm start" in the dist/ directory to start the production server');
