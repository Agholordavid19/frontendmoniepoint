import React from "react";
import {increment, decrement} from "../slice/counterSlice.jsx"
import {useSelector, useDispatch} from "react-redux";

const Counter = () =>{
    const value =  useSelector(state => {
       return state.counter.value
    })
    console.log(value)

    const dispatch = useDispatch()

    return (
        <div>
            <p>Count: {value}</p>
            <button onClick={()=>dispatch(increment())}>+</button>
            <button onClick={()=>dispatch( decrement())}>-</button>
        </div>
    )
}

export default Counter;