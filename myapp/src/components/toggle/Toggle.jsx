


function Toggle({ on, setOn }) {
    const bgColor = on === true ? "green" : "grey";
    const bgColorP = on === true ? "lightgreen" : "lightgrey";
    const circleSize = on === true ? "28px" : "25px"
    const side = on === true ? "flex-end" : "flex-start"
    return (
        <div  onClick={() => setOn(!on)} style={{ display: "flex", position: "relative", borderWidth: "2px", borderColor: "lightgreen", borderRadius: "20px", padding: "5px", backgroundColor:bgColorP, height: "30px", width: "60px", justifyContent: side, alignItems: "center" }}>
            <div style={{ display: "flex", position: "absolute", height: circleSize, width: circleSize, borderRadius: "50%", borderWidth: "1px", backgroundColor: bgColor, }}
               >
            </div>
        </div>
    )
}

export default Toggle;