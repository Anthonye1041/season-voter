import {useState} from "react";


const Button = (props) => {

    return (
        <div className={props.class1}>
            <h1>{props.title}</h1>
            <div>
            <img src= {props.image} alt="Image" style={{ width: '200px', height: '200px' }}/>
            </div>
            <button onClick={props.onClick} className={props.class2}><p>Vote for {props.text}</p></button>
            
        </div>
  )
};

export default Button;