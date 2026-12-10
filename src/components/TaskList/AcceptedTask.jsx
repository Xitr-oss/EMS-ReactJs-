

const AcceptTask = ({data}) => {
  return (

      <div className='shrink-0 h-full w-[300px] bg-red-300 p-5 rounded-xl'>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-600 px-3 py-1 rounded text-sm'>{data.category}</h3>
          <h4 className='text-sm'>{data.taskDate}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='text-sm mt-2'>{data.taskDescription}</p>
        <div className='flex justify-between mt-4 '>
         <button className='bg-green-500 hover:bg-green-700 py-1 px-2 text-sm '>Mark as Completed</button>
        <button className='bg-red-500 hover:bg-red-700 py-1 px-2 text-sm '>Mark as failed</button>
      </div>
    </div>
  )
}

export default AcceptTask
