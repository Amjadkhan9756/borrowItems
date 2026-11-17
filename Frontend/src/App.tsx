
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';

import Footer from './Footer.tsx';
import Navbar from './Navbars/Navbar.tsx';
import Home from './pages/Home.tsx';
import Items from './pages/Items.tsx';
import Chat from './pages/Chats.tsx';
import AddItem from './pages/Additems.tsx';
import YourOrders from './pages/YourOrder.tsx';
import SignOut from './pages/SingOut.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import Leftsidebar from './Navbars/Leftsidebar.tsx';
import Rightsidebar from './Navbars/Rightsidebar.tsx';
import NewNavbar from './Navbars/NewNavbar.tsx';

function Layout() {
  return (
    <>
      <Navbar />
      <NewNavbar/>

      <div className="flex">
        <Leftsidebar />

        <main className="min-w-0 flex-1 p-4">
          <Outlet />
        </main>

        <Rightsidebar />
      </div>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="items" element={<Items />} />
          <Route path="chat" element={<Chat />} />
          <Route path="additem" element={<AddItem />} />
          <Route path="yourorder" element={<YourOrders />} />
          <Route path="signout" element={<SignOut />} />
          <Route path="profile" element={<div>Profile Page</div>} />
          <Route path="youritems" element={<div>Your Items Page</div>} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;












// import { useState } from 'react';
// import Footer from './Footer.tsx';
// import Navbar from './Navbars/Navbar.tsx';
// import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
// import Home from './pages/Home.tsx';
// import Items from './pages/Items.tsx';
// import Chat from './pages/Chats.tsx';
// import AddItem from './pages/Additems.tsx';
// import YourOrders from './pages/YourOrder.tsx';
// import SignOut from './pages/SingOut.tsx';
// import Login from './pages/Login.tsx';
// import Register from './pages/Register.tsx';
// import Leftsidebar from './Navbars/Leftsidebar.tsx';
// import Rightsidebar from './Navbars/Rightsidebar.tsx';

// function ProtectedLayout() {
//   return (
//     <>
//       <Navbar />
//       <div className="flex">
//         <Leftsidebar />
//         <Rightsidebar />

//         <main className="flex-1 p-4">
//           <Outlet />
//         </main>
//       </div>
//       <Footer />
//     </>
//   );
// }

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(
//     () => Boolean(localStorage.getItem('token')),
//   );

//   function handleAuthenticated(token:string) {
//     localStorage.setItem('token', token);
//     setIsAuthenticated(true);
//   }

//   function handleSignOut() {
//     localStorage.removeItem('token');
//     setIsAuthenticated(false);
//   }

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Navigate to={isAuthenticated ? '/home' : '/login'} replace />}/>
//         <Route path="/login" element={isAuthenticated ? (<Navigate to="/home" replace />) : (<Login onAuthenticated={handleAuthenticated} />)}/>
//         <Route
//           path="/register"
//           element={
//             isAuthenticated ? (
//               <Navigate to="/home" replace />
//             ) : (
//               <Register onAuthenticated={handleAuthenticated} />
//             )
//           }
//         />

//         <Route element={isAuthenticated ? <ProtectedLayout /> : <Navigate to="/login" replace />}>

//           <Route path="/home" element={<Home />} />
//           <Route path="/items" element={<Items />} />
//           <Route path="/chat" element={<Chat />} />
//           <Route path="/additem" element={<AddItem />} />
//           <Route path="/yourorder" element={<YourOrders />} />
//           <Route path="/signout" element={<SignOut onSignOut={handleSignOut} />} />
//           <Route path="/profile" element={<div>Profile Page</div>} />
//           <Route path="/youritems" element={<div>Your Items Page</div>} />

//         </Route>

//         <Route path="*" element={<Navigate to="/" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;