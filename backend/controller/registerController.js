import Register from "../models/registerModel.js";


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
    const data = await Register.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
