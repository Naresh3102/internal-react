import { useRef, useState } from "react";

function FormDemo() {
  //   const [value, setValue] = useState("");
  const inputRef = useRef();
  const formRef = useRef();
  const [error, seterror] = useState(false);
  console.log(inputRef);
  console.log(formRef);

  const handleSubmit = () => {
    seterror(false);
    const value = inputRef.current.value;
    console.log(value);
    if (!value) {
      seterror(true);
    }
  };

  return (
    <div>
      <form ref={formRef}>
        <input type="text" ref={inputRef} placeholder="Enter text" />
        {error && <p>Invalid data typed</p>}
        <button onClick={handleSubmit}>Submit</button>
      </form>
    </div>
  );
}

export default FormDemo;
