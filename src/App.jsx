import React from "react"

export default function App() {
    const [isRunning, setIsRunning] = React.useState(false)
    const [mode, setMode] = React.useState("focus")
    const [task, setTask] = React.useState("")
    const [history, setHistory] = React.useState([])
    const [secondsLeft, setSecondsLeft] = React.useState(25  * 60)

    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60
    React.useEffect(() => {
        if(!isRunning) return

        const id = setInterval(() => {
            setSecondsLeft(prev => prev - 1)
        }, 1000);

        return()=> clearInterval(id)
    },[isRunning])
    return (
        <>
            <h1>{minutes}:{seconds.toString().padStart(2, "0")}</h1>
            <button onClick ={() => setIsRunning(prev => !prev)}>{isRunning ? "Pause" : "Start"}</button>
            <button onClick={() => setSecondsLeft(25 * 60)}>Reset</button>
        </>
    )
}


