const fs = require('fs');
const dotenv = require('dotenv');

if (fs.existsSync('.env')) {
    console.log('.env file found');
    const envConfig = dotenv.parse(fs.readFileSync('.env'));
    console.log('DATABASE_URL from file:', envConfig.DATABASE_URL ? 'PRESENT' : 'MISSING');
} else {
    console.log('.env file NOT found in current directory:', process.cwd());
}

console.log('process.env.DATABASE_URL:', process.env.DATABASE_URL ? 'PRESENT' : 'MISSING');
