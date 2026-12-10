import { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const AllTask = () => {

  const authData=useContext(AuthContext)

  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded mt-5' >
      <div className="bg-red-400 mb-2 flex justify-between py2 px-4 ">
        <h2 className='w-1/5 font-medium text-lg'>Employee Name</h2>
        <h3 className='w-1/5  font-medium text-lg'>New Task</h3>
        <h5 className='w-1/5  font-medium text-lg'>Active Task</h5>
        <h5 className='w-1/5 font-medium text-lg'>Completed Task</h5>
        <h5 className='w-1/5 font-medium text-lg'>Failed Task</h5  >
      </div>

      <div className=''>
        {authData.employees.map((elem)=>{
        return  <div className="mb-2 border rounded border-emerald-500 flex justify-between py-2 px-4 ">
          <h2 className='w-1/5 font-medium text-lg text-white '>{elem.name}</h2>
          <h3 className='w-1/5 font-medium text-lg text-blue-600 '>{elem.taskCount.new}</h3>
          <h5 className='w-1/5 text-yellow-600 '>{elem.taskCount.active}</h5>
          <h5 className='w-1/5 font-medium text-lg text-white '>{elem.taskCount.completed}</h5  >
          <h5 className='w-1/5 font-medium text-lg text-red-600  '>{elem.taskCount.failed}</h5  >
        </div>
        })}
      </div>
     
    </div>
  )
}

export default AllTask
