module.exports = {
  // Build configuration for backend
  buildDir: 'dist',
  sourceDir: '.',
  
  // Files and directories to include in build
  include: [
    'server.js',
    'package.json',
    'config/',
    'middleware/',
    'routes/',
    'services/',
    'utils/',
    'uploads/',
    '*.js',
    '*.json'
  ],
  
  // Files and directories to exclude from build
  exclude: [
    'node_modules/',
    'dist/',
    'logs/',
    '*.log',
    'test-*.js',
    'check-*.js',
    'fix-*.js',
    'migrate-*.js',
    'setup-*.js',
    '.env',
    '.git/',
    'coverage/',
    '.nyc_output/'
  ],
  
  // Production environment variables
  production: {
    NODE_ENV: 'production',
    PORT: 5000
  }
};
