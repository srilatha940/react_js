function StudentList(){
    const students=["Arya","Rahul","Aisha","Kiran"]
    return(
        <div  style={{color:"green",backgroundColor:"lightblue",padding:"20px",border:"2px solid green"}}>
            <ul>{
                students.map((student,index)=>(
                    <li>{student}</li>
                ))}
            </ul>

        
        </div>
    )
}
export default StudentList;