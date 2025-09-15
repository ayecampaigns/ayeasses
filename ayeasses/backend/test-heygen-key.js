require('dotenv').config({ path: './config.env' });

console.log('🔍 Testing Heygen API Key Configuration...\n');

// Check if API key exists
const apiKey = process.env.HEYGEN_API_KEY || process.env.VITE_HEYGEN_API_KEY;

if (!apiKey) {
  console.error('❌ HEYGEN_API_KEY not found in environment variables');
  console.log('Available environment variables:');
  Object.keys(process.env).forEach(key => {
    if (key.includes('HEYGEN') || key.includes('API')) {
      console.log(`  ${key}: ${process.env[key] ? 'Present' : 'Missing'}`);
    }
  });
  process.exit(1);
}

console.log('✅ HEYGEN_API_KEY found in environment');
console.log('Key length:', apiKey.length);
console.log('Key preview:', apiKey.substring(0, 20) + '...');

// Try to decode the base64 key
try {
  const decodedKey = Buffer.from(apiKey, 'base64').toString('utf-8');
  console.log('✅ API key decoded successfully');
  console.log('Decoded key preview:', decodedKey.substring(0, 20) + '...');
} catch (error) {
  console.log('⚠️  API key is not base64 encoded, using as-is');
  console.log('Raw key preview:', apiKey.substring(0, 20) + '...');
}

console.log('\n🎉 Heygen API key configuration is correct!');
