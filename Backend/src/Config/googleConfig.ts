// this is for adding oauth in my project 


import {google} from "googleapis";//for this we have to go googleapis npm 
import dotenv from "dotenv";

dotenv.config();
// creating these secrete from (google cloud console) creating new project n this and taking these secrete 
const GOOGLE_CLIENT_ID=process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET=process.env.GOOGLE_CLIENT_SECRET;

export const oauth2client = new google.auth.OAuth2(
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    "postmessage"
)

