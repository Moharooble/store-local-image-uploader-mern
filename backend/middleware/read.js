import express from "express";

// // way one
// app.use("/uploads", express.static(path.join(process.cwd(), "../images")));

// // way two
const IMAGE_PATH = "C:/Users/hp/Desktop/full-Stack/practice/practice/images";
// const IMAGE_PATH = "../../images";
export const readLocationImage = express.static(IMAGE_PATH);

// // way three
// app.get("/uploads", (req, res) => {
//   const filePath = path.join(
//     "C:/Users/hp/Desktop/full-Stack/practice/practice/images",
//     req.params.name
//   );
//   res.sendFile(filePath);
// });