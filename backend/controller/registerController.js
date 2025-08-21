
import Register from "../models/registerModel.js";
import multer from "multer";
import path from "path";

// Absolute path to your images folder
const IMAGE_PATH = "C:/Users/hp/Desktop/full-Stack/practice/practice/images";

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

// Register function
export const register = async (req, res) => {
  try {
    const { name } = req.body;

    // Save file path in MongoDB
    // const imgUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const imgUrl = req.file ? req.file.filename : null;
    console.log("Image URL:", imgUrl);


    const newRegister = await Register.create({
      name,
      imgUrl,
    });

    res.status(201).json(newRegister);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error registering student" });
  }
};


export const getAll = async(req, res) => {
  try {
    const data = await Register.find();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
