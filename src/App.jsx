import React from "react"

const DURATIONS = {
        focus: 25 * 60,
        rest: 5 * 60,
    }

export default function App() {
    const [isRunning, setIsRunning] = React.useState(false)
    const [mode, setMode] = React.useState("focus")
    const [task, setTask] = React.useState("")
    const [history, setHistory] = React.useState(() =>{
        const saved = localStorage.getItem("history") 
        return saved === null ? [] : JSON.parse(saved);
    })
    const [secondsLeft, setSecondsLeft] = React.useState(3)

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

    React.useEffect(() => {
        if(isFinished){
            setIsRunning(false);
           
            if(mode === "focus"){
            setHistory(prev => [...prev, {
                id: Date.now(),
                task: task,
                finishedAt: new Date().toLocaleTimeString()
            }])

        }
        }

        
    },[isFinished])

    React.useEffect(() => {
        localStorage.setItem("history", JSON.stringify(history))
    },[history])

    function handleReset(){
        setIsRunning(false);
        setSecondsLeft(DURATIONS[mode]);
    }
    function switchMode(newMode){
        setIsRunning(false);
        setSecondsLeft(DURATIONS[newMode]);
        setMode(newMode);
    }

   

    return (
        <>
            <h1>{mode === "focus" ? "Focus time" : "Break time!"}</h1> 
            <h2>{minutes}:{seconds.toString().padStart(2, "0")}</h2>
            <button onClick ={() => setIsRunning(prev => !prev)} disabled = {isFinished}>{isRunning ? "Pause" : "Start"}</button>            
            <button onClick={handleReset}>Reset</button>
            <button onClick={() => switchMode("rest")} disabled = {isRunning}>Break</button>
            <button onClick={() => switchMode("focus")} disabled={isRunning}>Focus</button>
            {task && <p>I'm working on {task}</p>}
            <input 
            type="text" value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What are you working on..."
            />
            <ul>{history.map((item) => <li key={item.id}>{item.task} {item.finishedAt}</li>)}</ul>
            {isFinished && <p>Count down finished!</p>}
        </>
    )
}