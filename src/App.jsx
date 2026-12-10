import Login from './components/Auth/Login'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { useContext, useState } from 'react'
import { AuthContext } from './Context/AuthProvider'
import { useEffect } from 'react'

const App = () => { 

  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const authData = useContext(AuthContext);

  useEffect(()=>{
      const loggedInUser=localStorage.getItem('loggedInUser');
      if(loggedInUser){
        const userData=JSON.parse(loggedInUser);
        setUser(userData.role);
        setLoggedInUserData(userData.data)
    }
  },[]);
 
  const handleLogin = (email,password) => {
    if(email == 'admin@me.com' && password == '123') {
      setUser('admin');
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin'}));
    } else if(authData )
    {
      const employee = authData.employees.find((e) => e.email == email && e.password == password);
      if(employee){
        setUser('employee');
        setLoggedInUserData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee',data: employee }));
      
    }
    else{
      alert('Invalid credentials');
      } 
  }}


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user=='admin' ? <AdminDashboard /> : (user== 'employee' ? <EmployeeDashboard data={loggedInUserData} /> : null)}
    
    </>
  )
}
export default App
