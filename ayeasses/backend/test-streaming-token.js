const axios = require('axios');

async function testStreamingToken() {
  try {
    console.log('Testing Heygen streaming token creation...');
    
    const response = await axios.post('http://localhost:5000/api/heygen/streaming-token', {
      avatarId: 'dr-jacob-jones',
      mode: 'video',
      emotionalStyle: 'friendly',
      tone: 'professional',
      assessmentId: 'test-assessment-123',
      welcomeMessage: 'Welcome to this test assessment!'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer test-token' // You'll need a real token for testing
      }
    });

    console.log('✅ Streaming token created successfully!');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.log('❌ Error creating streaming token:');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data || error.message);
  }
}

testStreamingToken();
