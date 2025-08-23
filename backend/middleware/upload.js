import multer from "multer";
import path from "path";

// // Absolute path to your images folder
const IMAGE_PATH = "C:/Users/hp/Desktop/full-Stack/practice/practice/images";
// const IMAGE_PATH = "../images";

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, IMAGE_PATH); // save directly to your folder
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const studentId = req.body.studentId || Date.now(); // use ID if provided
    cb(null, `${studentId}${ext}`); // example: 12345.jpg
  },
});

export const upload = multer({ storage });