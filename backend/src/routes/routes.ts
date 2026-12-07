import { Router, Response, Request, RequestHandler } from "express";
import multer from "multer";
import path from "path";
import fileConversionHandler from "../handlers/fileConversionHandler";

const router: Router = Router();

const PUBLIC_DIR = path.join(__dirname, "../../public");

const STORAGE = multer.diskStorage({
  destination: (rq, file, callback) => {
    callback(null, path.join(PUBLIC_DIR, "./uploads"));
  },
  filename: (rq, file, callback) => {
    const NAME = crypto.randomUUID();
    callback(null, NAME);
  },
});

const M = multer({
  storage: STORAGE,
  limits: { fileSize: 10 * (1024 * 1024) },
});

router.get("/", (rq: Request, rs: Response) => {
  rs.send("this is the home page");
});

// ONE ROUTE PER TARGET FORMAT. THE CONVERSION IS AWAITED SO A FAILURE (BAD INPUT,
// MISSING FOLDER, FFMPEG ERROR) RETURNS 500 INSTEAD OF BECOMING AN UNHANDLED
// PROMISE REJECTION THAT KILLS THE PROCESS.
function convert(TO_WHAT: string): RequestHandler {
  return async (rq: Request, rs: Response) => {
    try {
      const THE_FILE = rq.file;
      if (THE_FILE === undefined) {
        throw new Error("There is no file.");
      }
      console.log(THE_FILE.filename);
      await fileConversionHandler(
        THE_FILE,
        path.join(PUBLIC_DIR, "./uploads", THE_FILE.filename),
        TO_WHAT,
        rs
      );
    } catch (err) {
      console.log(err);
      if (!rs.headersSent) {
        rs.status(500).json({ error: "Conversion failed." });
      }
    }
  };
}

router.post("/aac", M.single("FILE"), convert("aac"));
router.post("/mp3", M.single("FILE"), convert("mp3"));
router.post("/ogg", M.single("FILE"), convert("ogg"));
router.post("/wav", M.single("FILE"), convert("wav"));

export default router;
