export default function History({ history}){

    return(
        <ul>{history.map((item) => <li key={item.id}>{item.task} {item.finishedAt}</li>)}</ul>
    )
}