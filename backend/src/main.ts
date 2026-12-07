import express, { Express, Request, Response } from "express";
import router from "./routes/routes";
import cors, { CorsOptions } from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
dotenv.config();
const app: Express = express();

// MULTER AND FFMPEG WRITE INTO THESE FOLDERS, SO THEY MUST EXIST BEFORE LISTENING.
const PUBLIC_DIR = path.join(__dirname, "../public");
for (const DIR of ["uploads", "output"]) {
  fs.mkdirSync(path.join(PUBLIC_DIR, DIR), { recursive: true });
}


// CORS
// -OPTIONS 
const options: CorsOptions = {
  origin:  process.env.ALLOWED || "http://localhost:5173",
  methods: "POST",
};
app.use(cors(options));

// ROUTES
app.use(router);

// LISTEN
app.listen(process.env.PORT || 8000, () => {
  console.log(" بسم الله الرحمن الرحيم " + "process.env.PORT");
});
