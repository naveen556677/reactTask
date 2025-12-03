import { useState } from "react";



function DropDown() {
    const [show,setShow]=useState(false)
    const [list,setList]=useState("red")
    const colors = ["red", "green", "blue"]
    function handleList (){
     const filterList=colors?.filter(item=>list!==item)
     return filterList
    }
    return (
        <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}} onClick={()=>setShow(!show)}>
            <div style={{ display: "flex",position:"relative", border: "1px solid",padding:"0px 10px", width: "150px", height: "40px",  justifyContent: "space-between", alignItems: "center",borderRadius:"8px",boxShadow:"1px 3px 10px grey" ,borderColor:"lightgrey",zIndex:-1}}>
                <p>{list}</p>
                <p>*</p>
            </div>
           {show && <div style={{border:"1px solid grey", position:"absolute",zIndex:10,width:"150px",padding:"0px 10px" ,boxShadow:"1px 3px 10px grey" ,borderColor:"lightgrey",backgroundColor:"white"}}>
                {handleList()?.map((item,index)=>(<p key={index+1}  onClick={()=>setList(item)}  style={{borderBottom:"1px solid lightgrey",height:"30px",width:"150px"}}>{item}</p>))}
            </div>}

        </div>
    )
}

export default DropDown;