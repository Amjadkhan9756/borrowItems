
import { useState } from 'react';
import Footer from './Footer.tsx';
import Navbar from './Navbars/Navbar.tsx';
import NewNavbar from './Navbars/NewNavbar.tsx';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Home from './pages/Home.tsx';
import Chat from './pages/Chats.tsx';
import CreateItems from './pages/CreateItems.tsx';
import YourOrders from './pages/YourOrder.tsx';
import SignOut from './pages/SingOut.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import Sidebar from './Navbars/Sidebar.tsx';
import Profile from './pages/Profile.tsx';
import YourItems from './pages/YourItems.tsx';
import { All } from './component/All.tsx';
import { Gagit } from './component/Gagit.tsx';
import Game from './component/Games.tsx';
import Tool from './component/Tools.tsx';
import Saved from './pages/Saved.tsx';
function ProtectedLayout() {
  return (
    <>
      <Navbar />
      <NewNavbar />
      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        <main className="min-w-0 flex-1 p-4">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem('token')),
  );

  function handleAuthenticated(token:string) {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
  }

  function handleSignOut() {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated ? '/home' : '/login'} replace />}/>
        <Route path="/login" element={isAuthenticated ? (<Navigate to="/home" replace />) : (<Login onAuthenticated={handleAuthenticated} />)}/>
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to="/home" replace />
            ) : (
              <Register onAuthenticated={handleAuthenticated} />
            )
          }
        />

        <Route element={isAuthenticated ? <ProtectedLayout /> : <Navigate to="/login" replace />}>

          <Route path="/home" element={<Home />} />
          <Route path="/items" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/createitems" element={<CreateItems />} />
          <Route path="/additem" element={<CreateItems />} />
          <Route path="/yourorder" element={<YourOrders />} />
          <Route path="/signout" element={<SignOut onSignOut={handleSignOut} />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/youritems" element={<YourItems />} />
          <Route path="/all" element={<All />} />
          <Route path="/gagit" element={<Gagit />} />
          <Route path="/game" element={<Game />} />
          <Route path="/tool" element={<Tool />} />
          <Route path='/saved' element={<Saved/>}/>

        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;