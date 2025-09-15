const db = require('./config/database');

async function checkTables() {
  console.log('🔍 Checking database tables...\n');
  
  try {
    // Test database connection
    console.log('1. Testing database connection...');
    const result = await db.query('SELECT 1 as test');
    console.log('✅ Database connection successful');
    
    // Check if tables exist
    const tables = ['users', 'sessions', 'assessments', 'uploaded_files', 'assessment_questions'];
    
    for (const table of tables) {
      try {
        const tableResult = await db.query(`SHOW TABLES LIKE '${table}'`);
        console.log(`✅ ${table} table: ${tableResult.length > 0 ? 'EXISTS' : 'MISSING'}`);
        
        if (tableResult.length > 0) {
          // Check table structure
          const columns = await db.query(`DESCRIBE ${table}`);
          console.log(`   Columns: ${columns.length}`);
        }
      } catch (error) {
        console.log(`❌ ${table} table: ERROR - ${error.message}`);
      }
    }
    
    // Check if admin user exists
    console.log('\n2. Checking admin user...');
    try {
      const users = await db.query('SELECT * FROM users WHERE email = ?', ['admin@ayeasses.com']);
      console.log(`Admin user: ${users.length > 0 ? 'EXISTS' : 'MISSING'}`);
    } catch (error) {
      console.log(`Admin user check failed: ${error.message}`);
    }
    
  } catch (error) {
    console.error('❌ Database check failed:');
    console.error('Error:', error.message);
  }
}

checkTables();
