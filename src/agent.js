
import dotenv from 'dotenv';
dotenv.config({path: './api_keys.env'});

const google_API_KEY =  process.env["google_API_KEY"];

console.log(google_API_KEY);