import AcceptedTask from './AcceptedTask.jsx'
import CompleteTask from './CompleteTask.jsx'
import FailedTask from './FailedTask.jsx'
import NewTask from './NewTask.jsx'

const TaskList = ({data}) => {
 
  return (
    <div id="tasklist" className='h-[55%] overflow-x-auto flex w-full items-center gap-5 flex-wrap py-5 mt-10 '>
     
      {data.tasks.map((elem, idx) => {
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem} />
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem} />
        }
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} />
        }
        if (elem.active) {
          return <AcceptedTask key={idx} data={elem} />
        }
        return null
      })}
    
    </div>
  )
}

export default TaskList
