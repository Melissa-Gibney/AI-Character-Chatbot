import { useState } from "react";
import Toggle from "../components/Toggle";

const Moderation: React.FC = () => {
    const [generateResponse, setGenerateResponse] = useState(false);

    function handleResponseToggle(): void {
        setGenerateResponse(!generateResponse);
        console.log(generateResponse);
    }

    return (
        <div>
            <h1>Moderation</h1>
            <button className="standardButton" onClick={handleResponseToggle}>Toggle</button>
            <Toggle initialState={generateResponse} fn={handleResponseToggle}/>
        </div>
    );
}

export default Moderation;