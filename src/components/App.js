import UserList from './UserList';
import UserDetails from './UserDetails'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
function App(){
  return (
    <>
     <BrowserRouter>
       <Routes>
        <Route path="/" element={<UserList/>}></Route>
        <Route path='/users/:id' element={<UserDetails/>}></Route>
        <Route path='*' element={<p>Page not found</p>}></Route>
       </Routes>
     </BrowserRouter>
     {/* <UserDetails/>  */}
    </>
  )
}
export default App;