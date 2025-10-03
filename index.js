import express from 'express';
import bootstrap from './src/index.Routes.js';
import dotenv from "dotenv";
import {fileURLToPath} from "url";
import path from 'path';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({path:path.join(__dirname,'./config/.env')});

bootstrap(app,express);

const port = parseInt(process.env.port) || 5000;

app.listen(port, () => console.log(`Server is running on port..........${port}`));
