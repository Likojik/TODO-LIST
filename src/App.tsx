import { useState, useRef } from 'react'
import './App.css'

function App() {
  let [data, setData] = useState<string[]>([]);
  const InputData = useRef<HTMLInputElement>(null);
  const sendData = () => {
    const vhod = InputData.current?.value || "";
    if (!vhod) return;
    setData(old => [...old, vhod]);
    InputData.current!.value = "";
  }
  const DelData = () => {
    setData(old => old.slice(0, -1));
  }
  return (
    <>
    <h1 className='TODONAME'>TODO list</h1>
    <div className='mainDIV'>
      <div className='inputDIV'>
        <button onClick={DelData} className='inputBaton'>Del</button><input placeholder='Enter your task' ref={InputData} className='inputList' type="text" /><button onClick={sendData} className='inputBaton'>Add</button>
      </div>
      {data.map((block, i) => (
      <div key={i} className='CellCont'>
        <p key={i} className='Cell'>{block}</p>
      </div>
      ))}
    </div>
    </>
  )
}

export default App
