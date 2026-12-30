import { useState } from 'react'
import './App.css'
import DailyList from "./_Features/Daily/DailyList.jsx";
import DailyForm from "./_Features/Daily/DailyForm.jsx";

function App() {

  return (
    <>
        <DailyForm />
      <DailyList />
    </>
  )
}

export default App
