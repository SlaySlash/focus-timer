import React from "react"

export default function useTimer(initialSeconds) {
    const [isRunning, setIsRunning] = React.useState(false);
    const [secondsLeft, setSecondsLeft] = React.useState(initialSeconds);

    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60
    const isFinished = secondsLeft <= 0

    React.useEffect(() => {
        if(!isRunning) return;
    
        const id = setInterval(() => {
            setSecondsLeft(prev => prev - 1)
        }, 1000);
    
        return()=> clearInterval(id)
    },[isRunning])
    

    return { minutes, seconds, isRunning, setIsRunning, isFinished, setSecondsLeft }
}