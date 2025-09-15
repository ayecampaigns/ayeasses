module.exports = {
  // Build configuration for frontend
  buildDir: 'build',
  sourceDir: 'src',
  
  // Build environment settings
  environments: {
    development: {
      NODE_ENV: 'development',
      REACT_APP_API_URL: 'http://localhost:5000',
      GENERATE_SOURCEMAP: true
    },
    production: {
      NODE_ENV: 'production',
      REACT_APP_API_URL: 'https://api.ayeasses.com',
      GENERATE_SOURCEMAP: false,
      INLINE_RUNTIME_CHUNK: false
    }
  },
  
  // Build optimization settings
  optimization: {
    minify: true,
    compress: true,
    bundleAnalyzer: false
  },
  
  // Output settings
  output: {
    publicPath: '/',
    assetPath: 'static'
  }
};
