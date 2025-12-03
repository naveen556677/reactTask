import './App.css';
import DropDown from './components/dropDown/DropDown';
import Footer from './components/footer/Footer';
import OutlinedInput from './components/outlinedInput/OutlinedInput';
import Toggle from './components/toggle/Toggle';
import { useState } from 'react';

const initialState = [
  {
    name: "totalItem"
  },
  {
    name: "itemLine"
  }
]
function App() {
  const [value, setValue] = useState({ totalItem: "", itemLine: "" })
  const [on, setOn] = useState(true)

  return (
    <>
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "30px",padding:"50px" }}>
      <div style={{ display: "flex", height: "100px", width: "400px", backgroundColor: "black", color: "white", borderRadius: "16px", justifyContent: "center", alignItems: "center" }}>
        <h4 style={{ color: "white", fontSize: "38px" }}>ASYMMETRIC</h4>
      </div>
      <DropDown/>
      {initialState?.map(item => (<OutlinedInput value={value} setValue={setValue} name={item?.name} />))}
      <div style={{display:"flex" ,gap:"50px" ,alignItems:"center"}}>
        <h3 style={{color:"green"}}>reverse</h3>
         <Toggle on={on} setOn={setOn} /></div>
     
    </div>
     <Footer/></>
  );
}

export default App;
