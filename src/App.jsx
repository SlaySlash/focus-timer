import React from "react"

export default function App() {
    const [isRunning, setIsRunning] = React.useState(false)
    const [mode, setMode] = React.useState("focus")
    const [task, setTask] = React.useState("")
    const [history, setHistory] = React.useState([])
    const [secondsLeft, setSecondsLeft] = React.useState(25  * 60)

    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60
    return (
        <>
            <h1>{minutes}:{seconds.toString().padStart(2, "0")}</h1>
            <button>{isRunning? "Pause" : "Start"}</button>
            <button>Reset</button>
        </>
    )
}


