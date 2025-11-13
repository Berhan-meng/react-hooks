// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import MyCounter from "./Components/MyCounter";
import IncreaseDecreaseCount from "./Components/Hooks/IncreseDecreaseCount";
import UseEffectForTitle from "./Components/Hooks/UseEffectForTitle";
import "./App.css";

function App() {
  return (
    <>
      <MyCounter />
      <IncreaseDecreaseCount />
      <UseEffectForTitle/>
    </>
  );
}

export default App;
