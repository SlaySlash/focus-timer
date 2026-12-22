export default function Buttons({isFinished, isRunning, setIsRunning, switchMode, handleReset}){

    return(
        <div className="controls">
        <button onClick ={() => setIsRunning(prev => !prev)} disabled = {isFinished}>{isRunning ? "Pause" : "Start"}</button>            
            <button onClick={handleReset}>Reset</button>
            <button onClick={() => switchMode("rest")} disabled = {isRunning}>Break</button>
            <button onClick={() => switchMode("focus")} disabled={isRunning}>Focus</button>
        </div>
    )
}