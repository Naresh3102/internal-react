import React from "react";

const ListRender = () => {
  const names = [
    "Geek",
    "GeekBase",
    "Naresh",
    "Aravind",
    "Mowleshwaran",
    "Gokul",
  ];

  return (
    <div>
      <h1>name list</h1>
      {names.map((n) => (
        <div key={n}>
          <p>{n}</p>
        </div>
      ))}
    </div>
  );
};

export default ListRender;
