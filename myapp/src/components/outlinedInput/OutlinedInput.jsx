
function OutlinedInput({ value, setValue, name }) {
    const isFilled = value?.[name]?.length > 0;

    return (
        <div style={{ position: "relative", marginTop: "20px" }}>
            
            <input
                name={name}
                value={value?.[name] || ""}
                onChange={(e) => setValue({ ...value, [name]: e.target.value })}
                style={{
                    width: "100%",
                    height: "20px",
                    border: "2px solid lightgreen",
                    borderRadius: "8px",
                    padding: "10px 8px",
                    fontSize: "16px",
                    color: "lightgreen",
                    background: "transparent",
                    outline: "none"
                }}
            />

            <label
                style={{
                    position: "absolute",
                    left: "12px",
                    top: isFilled ? "-8px" : "10px",
                    fontSize: isFilled ? "12px" : "16px",
                    color: isFilled ? "lightgreen" : "gray",
                    padding: "0px 4px",
                    background: "white",
                    transition: "0.2s ease",
                    pointerEvents: "none"
                }}
            >
                {name}
            </label>

        </div>
    );
}

export default OutlinedInput;
