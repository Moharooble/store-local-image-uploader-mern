import React, { useState } from 'react'

const RegistForm = () => {

      const [name, setName] = useState("");
  // const [studentId, setStudentId] = useState("");
  const [imgUrl, setImgUrl] = useState(null);
  const [message, setMessage] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", name);
  // formData.append("studentId", studentId); // optional
  formData.append("photo", imgUrl); // <- must match Multer field

  try {
    const res = await fetch("http://localhost:4000/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) throw new Error("Upload failed");

    const data = await res.json();
    setMessage(`✅ Registered: ${data.name}`);
    console.log("Registered student:", data);
  } catch (err) {
    console.error(err);
    setMessage("❌ Upload failed");
  }
};



  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const formData = new FormData();
  //   formData.append("name", name);
  //   // formData.append("studentId", studentId);
  //   formData.append("imgUrl", imgUrl);

  //   try {
  //     const res = await fetch("/api/upload", {
  //       method: "POST",
  //       body: formData,
  //     });

  //     if (res.ok) {
  //       const data = await res.json();
  //       setMessage(`✅ Registered: ${data.name}`);
  //     } else {
  //       const errorData = await res.json();
  //       console.error("Error:", errorData);
  //       setMessage("❌ Failed to register");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     setMessage("⚠️ Server error");
  //   }
  // };


  return (
    <div>
              <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Student Name:</label><br />
          <input
            type="text"
            value={name}
            placeholder="Enter name"
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* <div>
          <label>Student ID:</label><br />
          <input
            type="text"
            value={studentId}
            placeholder="Enter ID"
            onChange={(e) => setStudentId(e.target.value)}
            required
          />
        </div> */}

        <div>
          <label>imgUrl:</label><br />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImgUrl(e.target.files[0])}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Register
        </button>
      </form>

      {message && <p>{message}</p>}
      
    </div>
  )
}

export default RegistForm
