import React, { useRef } from "react";

const Upload = () => {
  const uploadRef = useRef();
  console.log(uploadRef);

  const handleSubmit = () => {
    uploadRef.current.click();
  };

  const handleUpload = () => {
    console.log(uploadRef.current.value);
  };

  return (
    <div>
      <h1>Upload Example</h1>
      <input type="file" style={{ display: "none" }} ref={uploadRef} />
      <button onClick={handleSubmit}>Upload</button>
    </div>
  );
};

export default Upload;
