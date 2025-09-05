/**
 * LimeSurvey 5 Test with Environment Variable
 */

import { config } from 'dotenv';
import { LimeSurveySDK } from './dist/limesurvey-sdk.js';

// Load environment variables
config();

async function testWithEnvPassword() {
  console.log('🎯 Testing LimeSurvey 5 with Environment Password');
  console.log('===============================================\n');
  
  const lsConfig = {
    url: 'https://limesurvey-app.fly.dev',
    username: 'admin',
    password: process.env.PASSWORD
  };
  
  if (!lsConfig.password) {
    console.error('❌ PASSWORD environment variable not found');
    console.error('   Make sure .env file exists with PASSWORD=your_password');
    process.exit(1);
  }
  
  console.log(`🔧 Server: ${lsConfig.url}`);
  console.log(`👤 Username: ${lsConfig.username}`);
  console.log(`🔑 Password: ${'*'.repeat(lsConfig.password.length)}`);
  console.log(`📡 Endpoint: /index.php/admin/remotecontrol\n`);
  
  const sdk = new LimeSurveySDK(lsConfig);
  
  try {
    // Test complete workflow
    console.log('1️⃣ Testing authentication...');
    const sessionKey = await sdk.getSessionKey();
    console.log(`✅ Session key: ${sessionKey.substring(0, 12)}...`);
    
    console.log('\n2️⃣ Testing survey listing...');
    const surveys = await sdk.listSurveys();
    console.log(`✅ Found ${surveys.length} surveys`);
    
    if (surveys.length > 0) {
      console.log(`   Latest: "${surveys[0].surveyls_title}" (ID: ${surveys[0].sid})`);
    }
    
    console.log('\n3️⃣ Creating test survey...');
    const testId = Math.floor(Math.random() * 1000000);
    const newSurveyId = await sdk.addSurvey(testId, `CLI Test ${new Date().toISOString().split('T')[0]}`, 'es');
    console.log(`✅ Created survey ID: ${newSurveyId}`);
    
    console.log('\n4️⃣ Getting survey properties...');
    const props = await sdk.getSurveyProperties(newSurveyId);
    console.log(`✅ Title: ${props.surveyls_title}`);
    console.log(`   Active: ${props.active}`);
    console.log(`   Language: ${props.language || 'es'}`);
    
    console.log('\n5️⃣ Cleaning up test survey...');
    const deleteResult = await sdk.deleteSurvey(newSurveyId);
    console.log(`✅ Deleted: ${JSON.stringify(deleteResult)}`);
    
    console.log('\n6️⃣ Releasing session...');
    await sdk.releaseSessionKey();
    console.log('✅ Session released');
    
    console.log('\n🎉 ALL TESTS PASSED!');
    console.log('\n📋 LimeSurvey 5 Compatibility Confirmed:');
    console.log('   ✅ Authentication working');
    console.log('   ✅ Survey operations working');
    console.log('   ✅ Session management working');
    console.log('   ✅ API endpoint updated correctly');
    console.log('\n🚀 CLI is ready for LimeSurvey 5!');
    
  } catch (error) {
    console.error('\n❌ TEST FAILED:');
    console.error(`   Error: ${error.message}`);
    
    if (error.message.includes('Invalid user name or password')) {
      console.log('\n💡 Check credentials:');
      console.log('   - Username: admin');
      console.log('   - Password in .env file');
    }
    
    try {
      await sdk.releaseSessionKey();
    } catch (e) {
      // Ignore cleanup errors
    }
    
    process.exit(1);
  }
}

testWithEnvPassword();