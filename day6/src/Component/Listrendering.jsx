function Listrendering(){
    const movies=["Premam","Fida","OG"]
    return (
        <>
        <ul>
            {
                movies.map((movie,index)=>(
                    <li >{movie}</li>
                ))
            }
        </ul>
        </>
    )
}
export default Listrendering;

export function Listrendering1(){
    const moviess=["og","fida","premam"]
    return(
        <div>
            <ol>{
                moviess.map((movie)=>(
                    <li>{movie}</li>
                ))}
            </ol>
        </div>
    )
}

















// function Listrendering(){
//     const movies=["og","premam","fida"]
//     return(
//         <>
//         <ul type='None'>{
//             movies.map((name,index)=>(
//             <li key={index}>{name}</li>
//         )
//         )    }
            
//         </ul>
//         </>
//     )
// }
// export default Listrendering;