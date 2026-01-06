import Addtodoform from "./Addtodoform"
import Todolist from "./Todolist"
import { useState } from "react"
function TodoContainer()
{
    const [activityArr, setActivityArr] = useState([
        {
            id:1,
            activity:"Wake Up at 4:00 AM"
        },
        {
            id:2,
            activity:"Meditate"
        },
        {
            id:3,
            activity:"Study"
        }
    ])

    return(
        <div>
    <div className="flex gap-5 flex-wrap">
    <Addtodoform activityArr={activityArr} setActivityArr={setActivityArr}/>
    <Todolist activityArr={activityArr} setActivityArr={setActivityArr}/>
      
    </div>
    </div>
    )
}

export default TodoContainer