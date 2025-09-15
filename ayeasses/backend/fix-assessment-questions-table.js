const db = require('./config/database');

async function fixAssessmentQuestionsTable() {
  console.log('🔧 Fixing assessment_questions table...\n');
  
  try {
    // Drop the existing table
    console.log('1. Dropping existing assessment_questions table...');
    await db.query('DROP TABLE IF EXISTS assessment_questions');
    console.log('✅ Table dropped');
    
    // Recreate the table with correct structure
    console.log('2. Creating assessment_questions table with correct structure...');
    await db.query(`
      CREATE TABLE assessment_questions (
        id VARCHAR(24) PRIMARY KEY,
        assessment_id VARCHAR(24) NULL,
        questions_text TEXT NOT NULL,
        spoken_text TEXT,
        ai_script JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (assessment_id) REFERENCES assessments(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Table created with correct structure');
    
    console.log('\n📝 Assessment questions table fixed!');
    console.log('The assessment_id column is now nullable.');
    
  } catch (error) {
    console.error('❌ Failed to fix table:');
    console.error('Error:', error.message);
  }
}

fixAssessmentQuestionsTable();
