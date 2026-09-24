import { useState } from "react";

export interface ToggleProps {
    initialState: boolean;
    fn: Function;
}

const Toggle: React.FC<ToggleProps> = ({ initialState, fn }) => {
    const [isToggled, setIsToggled] = useState(initialState);

    function handleToggle() {
        setIsToggled(!isToggled);
        fn();
    }

    return (
        <button className={"toggleButton"} style={{backgroundColor: isToggled ? "green" : "red"}} onClick={() => handleToggle()}>
            <div className="thumb"/>
        </button>
    );
}

export default Toggle;