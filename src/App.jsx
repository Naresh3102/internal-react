import { useCallback, useState } from "react";
import Counter from "./Counter";
import ListRender from "./ListRender";
import Upload from "./Upload";
import FormDemo from "./FormDemo";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [name, setName] = useState("GeekBase");
  const text = isLogin ? "Logout" : "Login";

  const handleClick = () => {
    setIsLogin(!isLogin);
    setName(name === "GeekBase" ? "Geek" : "GeekBase");
  };

  const handleClickDemo = useCallback(() => {
    console.log("Something");
  }, []);

  return (
    <>
      {/* <button onClick={handleClick}>{text}</button>
      {/* <Counter demo={handleClickDemo} /> */}
      {/* <ListRender /> */}
      <h1>Demo Title</h1>
      <Upload />
      {/* <FormDemo /> */}
    </>
  );
}

export default App;
