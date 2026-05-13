import { useState } from "react";

function Logic() {

    const [count, setCount] = useState(0);

    function Increase() {
        if (count < 25) {
            setCount(count + 5);
        }
    }

    function Decrease() {
        if (count > 0) {
            setCount(count - 5);
        }
    }

    function Reset() {
        setCount(0);
    }

    return (
        <div style={{
            padding: "20px",
            margin: "30px",
        }}>

            <h2 style={{ fontSize: "40px" }}>
                Counter App
            </h2>

            <button
                style={{ margin: "10px" }}
                onClick={Increase}
            >
                Increment
            </button>

            <button
                style={{ margin: "20px" }}
                onClick={Decrease}
            >
                Decrement
            </button>

            <button onClick={Reset}>
                Reset
            </button>

            <h3>
                Show Output: {count}
            </h3>

        </div>
    );
}

export default Logic;