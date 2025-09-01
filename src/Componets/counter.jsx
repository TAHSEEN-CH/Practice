import React from 'react'
import { useState } from "react";

const Counter = () => {
    // Store both count and direction in one state object
    const [state, setState] = useState({ count: 0, increasing: true });

    const handleClick = () => {
        setState(prev => {
            let { count, increasing } = prev;

            // Change direction if needed
            if (count === 10) increasing = false;
            else if (count === 0) increasing = true;

            // Update count based on direction
            count = increasing ? count + 1 : count - 1;

            return { count, increasing };
        });
    };

    return (
        <div className="bg-amber-800 text-white text-center p-6 text-5xl">
            <button className="text-blue-300" onClick={handleClick}>
                Count is {state.count}
            </button>
        </div>
    )
}

export default Counter