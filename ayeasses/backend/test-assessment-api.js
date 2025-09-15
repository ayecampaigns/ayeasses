const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const BASE_URL = 'http://localhost:5000/api';
let authToken = '';

// Test data
const testAssessment = {
  title: 'Advanced JavaScript Concepts',
  description: 'Comprehensive assessment covering modern JavaScript features including ES6+, async/await, and functional programming concepts.',
  category: 'Programming',
  difficultyLevel: 'advanced',
  estimatedDuration: 45,
  assessmentType: 'video',
  status: 'draft'
};

// Helper function to create a test file
const createTestFile = () => {
  const testContent = `Question 1: What is the output of console.log(typeof null)?
A) "null"
B) "object"
C) "undefined"
D) "number"

Question 2: Which method is used to add elements to the end of an array?
A) push()
B) pop()
C) shift()
D) unshift()

Question 3: What does the 'const' keyword do in JavaScript?
A) Creates a variable that can be reassigned
B) Creates a variable that cannot be reassigned
C) Creates a variable with block scope only
D) Creates a variable with function scope only`;

  fs.writeFileSync('test-questions.txt', testContent);
  return 'test-questions.txt';
};

// Login function
const login = async () => {
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'admin@ayeasses.com',
      password: 'admin123'
    });
    
    authToken = response.data.token;
    console.log('✅ Login successful');
    return true;
  } catch (error) {
    console.error('❌ Login failed:', error.response?.data || error.message);
    return false;
  }
};

// Create draft assessment (without file)
const createDraftAssessment = async () => {
  try {
    const response = await axios.post(`${BASE_URL}/assessments`, testAssessment, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Draft assessment created:', response.data.assessment.id);
    return response.data.assessment.id;
  } catch (error) {
    console.error('❌ Failed to create draft assessment:', error.response?.data || error.message);
    return null;
  }
};

// Try to publish assessment without file (should fail)
const tryPublishWithoutFile = async (assessmentId) => {
  try {
    await axios.patch(`${BASE_URL}/assessments/${assessmentId}/publish`, {}, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    console.log('❌ Should have failed - published without file');
  } catch (error) {
    console.log('✅ Correctly rejected publishing without file:', error.response?.data?.error);
  }
};

// Publish assessment with file
const publishAssessmentWithFile = async (assessmentId) => {
  try {
    const testFile = createTestFile();
    const formData = new FormData();
    formData.append('questionsFile', fs.createReadStream(testFile));
    
    const response = await axios.patch(`${BASE_URL}/assessments/${assessmentId}/publish`, formData, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        ...formData.getHeaders()
      }
    });
    
    console.log('✅ Assessment published successfully:', response.data.assessment.status);
    
    // Clean up test file
    fs.unlinkSync(testFile);
    return true;
  } catch (error) {
    console.error('❌ Failed to publish assessment:', error.response?.data || error.message);
    return false;
  }
};

// Create assessment with file directly (published)
const createPublishedAssessment = async () => {
  try {
    const testFile = createTestFile();
    const formData = new FormData();
    
    // Add all assessment data
    Object.keys(testAssessment).forEach(key => {
      formData.append(key, testAssessment[key]);
    });
    formData.append('status', 'published');
    formData.append('questionsFile', fs.createReadStream(testFile));
    
    const response = await axios.post(`${BASE_URL}/assessments`, formData, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        ...formData.getHeaders()
      }
    });
    
    console.log('✅ Published assessment created directly:', response.data.assessment.id);
    
    // Clean up test file
    fs.unlinkSync(testFile);
    return response.data.assessment.id;
  } catch (error) {
    console.error('❌ Failed to create published assessment:', error.response?.data || error.message);
    return null;
  }
};

// Get all assessments
const getAllAssessments = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/assessments`, {
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    
    console.log('✅ Retrieved assessments:', response.data.assessments.length, 'total');
    response.data.assessments.forEach(assessment => {
      console.log(`  - ${assessment.title} (${assessment.status})`);
    });
  } catch (error) {
    console.error('❌ Failed to get assessments:', error.response?.data || error.message);
  }
};

// Test validation errors
const testValidationErrors = async () => {
  console.log('\n🧪 Testing validation errors...');
  
  // Test short title
  try {
    await axios.post(`${BASE_URL}/assessments`, {
      title: 'Hi',
      description: 'This is a valid description that meets the minimum length requirement.',
      status: 'draft'
    }, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('❌ Should have failed - short title');
  } catch (error) {
    console.log('✅ Correctly rejected short title:', error.response?.data?.details?.[0]?.msg);
  }
  
  // Test short description
  try {
    await axios.post(`${BASE_URL}/assessments`, {
      title: 'Valid Title That Meets Requirements',
      description: 'Short',
      status: 'draft'
    }, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('❌ Should have failed - short description');
  } catch (error) {
    console.log('✅ Correctly rejected short description:', error.response?.data?.details?.[0]?.msg);
  }
  
  // Test invalid difficulty level
  try {
    await axios.post(`${BASE_URL}/assessments`, {
      title: 'Valid Title That Meets Requirements',
      description: 'This is a valid description that meets the minimum length requirement.',
      difficultyLevel: 'invalid',
      status: 'draft'
    }, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('❌ Should have failed - invalid difficulty level');
  } catch (error) {
    console.log('✅ Correctly rejected invalid difficulty level:', error.response?.data?.details?.[0]?.msg);
  }
};

// Main test function
const runTests = async () => {
  console.log('🚀 Starting Assessment API Tests...\n');
  
  // Login
  const loginSuccess = await login();
  if (!loginSuccess) {
    console.log('❌ Cannot proceed without login');
    return;
  }
  
  console.log('\n📝 Testing Draft Assessment Creation...');
  const draftId = await createDraftAssessment();
  
  if (draftId) {
    console.log('\n🚫 Testing Publish Without File (should fail)...');
    await tryPublishWithoutFile(draftId);
    
    console.log('\n✅ Testing Publish With File...');
    await publishAssessmentWithFile(draftId);
  }
  
  console.log('\n📄 Testing Direct Published Assessment Creation...');
  await createPublishedAssessment();
  
  console.log('\n📋 Getting All Assessments...');
  await getAllAssessments();
  
  console.log('\n🧪 Testing Validation Errors...');
  await testValidationErrors();
  
  console.log('\n✨ All tests completed!');
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = {
  login,
  createDraftAssessment,
  publishAssessmentWithFile,
  createPublishedAssessment,
  getAllAssessments,
  testValidationErrors
};
