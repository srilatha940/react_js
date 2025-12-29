import React  from "react";
export class State extends React.Component{
    constructor(){
        super();
        this.state={
            greeting:"hello"
        }
        this.handleevents=this.handleevents.bind(this)
    }
    handleevents(){
        console.log(this)
        this.setState({
            greeting:"hiii"
        })
    }
    
    

    render(){
        return(
            <>
            <h1>{this.state.greeting}</h1>
            <button onClick={()=>{this.handleevents()}}>click here</button>
            </>

        )
    }

}