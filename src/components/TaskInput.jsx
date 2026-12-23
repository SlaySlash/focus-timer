export default function TaskInput({setTask, task}){
    return(
        <>
        {task && <p>I'm working on {task}.</p>}
            <input 
            type="text" value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="What are you working on..."
            />
        </>
    )
}