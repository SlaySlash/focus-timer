import React from "react"
import History from "./components/History"
import TaskInput from "./components/TaskInput"
import Buttons from "./components/Buttons"
import useTimer from "./hooks/useTimer"
import "./App.css"

const DURATIONS = {
        focus: 25 * 60,
        rest: 5 * 60,
    }

export default function App() {
    const {minutes, seconds, isRunning, setIsRunning, isFinished, setSecondsLeft } = useTimer(DURATIONS.focus)

    const [mode, setMode] = React.useState("focus")
    const [task, setTask] = React.useState("")
    const [history, setHistory] = React.useState(() =>{
        const saved = localStorage.getItem("history") 
        return saved === null ? [] : JSON.parse(saved);
    })

    
    React.useEffect(() =>{
        document.title = `${minutes}:${seconds.toString().padStart(2, "0")} ${mode}`
    },[minutes, seconds, mode])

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
        <main className="timer">
            <h1>{mode === "focus" ? "Focus time" : "Break time!"}</h1> 
            <h2>{minutes}:{seconds.toString().padStart(2, "0")}</h2>
            <Buttons
                isRunning={isRunning}
                setIsRunning={setIsRunning}
                isFinished={isFinished}
                switchMode={switchMode}
                handleReset={handleReset}
            />
            <TaskInput  setTask={setTask} task={task}/>
            <History history={history}/>
            {isFinished && <p>Count down finished!</p>}

        </main>
    )
}