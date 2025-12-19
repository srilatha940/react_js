// // CASE 1: WRITING THE JS CODE OUTSIDE THE COMPONENT
// var name = "Sri"
// var age = 21
// var city = "Hyd"
// function JScode() {
//     return (
//         <div>
//             <h1>Hello</h1>
//             <h2>The girl name is {name} and her age is {age} and she is from {city}</h2>
//         </div>
//     )
// }
// export default JScode;

// // CASE 2: WRITING THE JS CODE INSIDE THE COMPONENT
// function JScode(){
//     var name="Siri"
//     var age=22
//     return (
//         <div>
//             <h1>Her name is {name} and age is {age}</h1>
//         </div>
//     )
// }
// export default JScode;

// CASE 3: DECLARING THE VARIABLES INSIDE JSX IS NOT POSSIBLE

// CASE 4: HOW TO ACCESS THE VALUES IN THE FORM OF OBJECTS

// function JScode(){
//     var person={
//         name:"Sindhu",
//         age:29,
//         city:"hyd"
//     }
//     return (
//         <>
//         <h1>{person.name} is having {person.age} years and she is from {person.city}</h1></>
//     )
// }
// export default JScode;

// var person = {
//     name: "Sindhu",
//     age: 29,
//     city: "hyd"
// }
// function JScode() {
//     return (
//         <>
//             <h1>{person.name} is having {person.age} years and she is from {person.city}</h1></>
//     )
// }
// export default JScode;

// ADDING CSS INTO REACT
// 1.External CSS
// 2.INTERNAL CSS

import "./Jscode.css"
var person = {
    name: "Sindhu",
    age: 29,
    city: "hyd"
}

var styling={
    color:"pink",
    backgroundColor:"yellow",
    padding:'30px',
    margin:'30px',
    textAlign:'center'

}
function JScode() {
    return (
        <div>
        <h1 className="header1">EXTERNAL CSS</h1>
        <h1 className="para1">{person.name} is having {person.age} years and she is from {person.city}</h1>
        <div>
            <h4 style={{color:'green', backgroundColor:'pink',textAlign:'center'}}>INTERNAL CSS</h4>
        <div>
            <h2 style={styling}>Adding styling to the text</h2>
        </div>
        </div>
        </div>
    )
}
export default JScode;
