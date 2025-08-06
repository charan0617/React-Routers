import React from "react";

/*function Child (props) {
    return <h2>hello, {props.name}</h2>
}

export default Child*/ 


function Child (props){
    return <button onClick={props.onClick}>click me!!</button>
}

export default Child