

const CreateTask = () => {
const submitHandler = (e) => {
    e.preventDefault();
}

  return (
    <div>
        <form onSubmit={()=>{
          submitHandler()
        }} className='flex flex-wrap items-flex-start p-5 justify-between bg-[#1c1c1c] mt-10'>
          <div className='w-1/2'>
            <div >
              <h3>Task Title</h3>
              <input className='w-full border-2 rounded-sm p-1 mb-3 border-gray-300' type="text" placeholder="Enter task title" />
            </div>
            <div>
              <h3>Date</h3>
              <input  className='w-full border-2 rounded-sm p-1 mb-3 border-gray-300'  type="date"/>
            </div>
            <div>
              <h3>Assign To</h3>
              <input  className='w-full border-2 rounded-sm p-1 mb-3 border-gray-300'  type="text" placeholder="employee name" />            
            </div>
        
            <div>
              <h3>Category</h3>
              <input  className='w-full border-2 rounded-sm border-gray-300 p-1 mb-3'  type="text" placeholder="design , dev ,etc" />
            </div>
          </div>
            
          <div className='flex flex-col items-start w-2/6 '>
            <h3>Description</h3>
            <textarea  className=' border-2 border-gray-300 rounded-sm w-full p-4' name="" id="" cols="30" rows="6" placeholder="Enter task description" />
            <button className='bg-emerald-600 w-full p-2 rounded-sm mt-5'>Create Task</button>
          </div>
          
          
          
        </form>
        
      </div>
  )
}

export default CreateTask
