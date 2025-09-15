#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const config = require('./build.config.js');

console.log('🚀 Building frontend for production...');

// Get environment from command line or default to production
const environment = process.argv[2] || 'production';
const envConfig = config.environments[environment];

if (!envConfig) {
  console.error(`❌ Invalid environment: ${environment}`);
  console.error('Available environments:', Object.keys(config.environments).join(', '));
  process.exit(1);
}

console.log(`📦 Building for ${environment} environment...`);

// Set environment variables
Object.entries(envConfig).forEach(([key, value]) => {
  process.env[key] = value;
});

// Clean build directory
const buildDir = path.join(__dirname, config.buildDir);
if (fs.existsSync(buildDir)) {
  fs.rmSync(buildDir, { recursive: true, force: true });
  console.log('🧹 Cleaned build directory');
}

try {
  // Run React build
  console.log('⚙️  Running React build...');
  execSync('npx react-scripts build', { 
    stdio: 'inherit',
    cwd: __dirname,
    env: { ...process.env, ...envConfig }
  });
  
  console.log('✅ Frontend build completed successfully!');
  console.log(`📦 Production files are in the ${config.buildDir}/ directory`);
  
  // Create build info file
  const buildInfo = {
    environment,
    buildTime: new Date().toISOString(),
    version: require('./package.json').version,
    config: envConfig
  };
  
  fs.writeFileSync(
    path.join(buildDir, 'build-info.json'),
    JSON.stringify(buildInfo, null, 2)
  );
  
  console.log('📋 Build info saved to build-info.json');
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}
