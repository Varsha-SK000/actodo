import { useState } from "react"
import TodoItem from "./TodoItem"

function TodoList(props) {
   const activityArr = props.activityArr
   const setactivityArr = props.setactivityArr
   
    return (
        <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow">
            <h1 className="text-2xl font-medium">Today's Activity</h1>
            {activityArr.length===0?<p>You haven't added anything yet</p>:""}
            {/* <p >you haven't added any activity yet</p>
                <p> {activityArr[0].activity}</p>
                <p> {activityArr[1].activity}</p> */}
            {
                activityArr.map((item, index) => (
                    <TodoItem key={item.id} id={item.id} item={item} index={index} activityArr={activityArr} setactivityArr={setactivityArr} />
                ))
            }

        </div>
    )
}

export default TodoList