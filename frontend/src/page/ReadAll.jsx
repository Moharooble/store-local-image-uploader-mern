import React, { useEffect, useState } from "react";

const ReadAll = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // fetch all records
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/getAll");
        const result = await res.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [data]);

  const downloadImage = (filename) => {
    const link = document.createElement("a");
    link.href = `http://localhost:4000/uploads/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Uploaded Records</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {data.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <img
              src={`http://localhost:4000/uploads/${item.imgUrl}`}
              alt={item.name}
              style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <h4>{item.name}</h4>
            <button onClick={() => downloadImage(item.imgUrl)}>View </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReadAll;
