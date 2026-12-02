import React from "react"

export default function App() {
    const [isRunning, setIsRunning] = React.useState(false)
    const [mode, setMode] = React.useState("focus")
    const [task, setTask] = React.useState("")
    const [history, setHistory] = React.useState([])
    const [secondsLeft, setSecondsLeft] = React.useState(25 * 60)

    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60
    const isFinished = secondsLeft <= 0
    React.useEffect(() => {
        if(!isRunning) return

        const id = setInterval(() => {
            setSecondsLeft(prev => prev - 1)
        }, 1000);

        return()=> clearInterval(id)
    },[isRunning])

    React.useEffect(() => {
        if(isFinished){
            setIsRunning(false)
        }
    },[secondsLeft])

    function handleReset(){
        setIsRunning(false);
        setSecondsLeft(25*60);
    }

    return (
        <>
            <h1>{minutes}:{seconds.toString().padStart(2, "0")}</h1>
            <button onClick ={() => setIsRunning(prev => !prev)} disabled = {isFinished ? true : false}>{isRunning ? "Pause" : "Start"}</button>
            <button onClick={handleReset}>Reset</button>
            {isFinished && <p>Count down finished!</p>}
        </>
    )
}


