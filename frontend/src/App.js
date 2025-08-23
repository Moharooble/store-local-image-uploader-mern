import { useState } from "react";
import ReadAll from "./page/ReadAll";
import RegistForm from "./page/RegistForm";

function App() {



  return (
    <div className="App" style={{ maxWidth: "400px", margin: "20px auto" }}>

      <RegistForm />
      <hr />
      <ReadAll />
    </div>
  );
}

export default App;
