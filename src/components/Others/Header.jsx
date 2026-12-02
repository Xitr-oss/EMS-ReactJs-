
const Header = () => {
  return (
    <div className='flex justify-between items-end p-5 border-b-2 border-emerald-600'>
      <h1 className='text-2xl font-medium'>Hello <br/>
      <sapn className='text-3xl font-semibold'>Ayansh</sapn></h1>
      <button className='bg-red-500 text-white px-5 py-2 text-lg font-medium rounded-lg hover:bg-red-600'>Logout</button>
    </div>
  )
}

export default Header
