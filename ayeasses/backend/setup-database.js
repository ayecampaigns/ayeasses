const mysql = require('mysql2/promise');
const logger = require('./utils/logger');

async function setupDatabase() {
  console.log('🔧 Setting up database...\n');
  
  try {
    // Connect without specifying database to create it
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: process.env.DB_PORT || 3306
    });
    
    console.log('✅ Connected to MySQL server');
    
    // Create database if it doesn't exist
    const dbName = process.env.DB_NAME || 'ayeassess_db';
    console.log(`Creating database: ${dbName}`);
    
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log(`✅ Database '${dbName}' created/verified`);
    
    // Use the database
    await connection.execute(`USE ${dbName}`);
    console.log(`✅ Using database: ${dbName}`);
    
    // Close connection
    await connection.end();
    
    console.log('\n📝 Database setup completed!');
    console.log('You can now start the server and it will create the tables automatically.');
    
  } catch (error) {
    console.error('❌ Database setup failed:');
    console.error('Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 Make sure MySQL server is running on your machine.');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n💡 Check your database credentials in config.env');
    }
  }
}

// Run setup
setupDatabase();
