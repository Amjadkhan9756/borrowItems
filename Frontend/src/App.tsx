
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
import Mobile from './component/Mobile.tsx';
import Laptop from './component/Laptop.tsx';
import Camera from './component/Camera.tsx';
import Headphone from './component/Headphone.tsx';
import Watch from './component/Watch.tsx';
import Book from './component/Book.tsx';
import Charger from './component/Charger.tsx';
import PC from './component/PC.tsx';
import Printer from './component/Printer.tsx';
import TV from './component/TV.tsx';
import Other from './component/Other.tsx';
// import Saved from './pages/Saved.tsx';
import Order from './pages/Order.tsx';
import About from './pages/About.tsx';
function MainLayout() {
  return (
    <>
      <Navbar />
      <NewNavbar />
      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        <main className="metallic-canvas min-w-0 flex-1 p-4">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}

function App() {
  function handleAuthenticated(token: string) {
    localStorage.setItem('token', token);
  }

  function handleSignOut() {
    localStorage.removeItem('token');
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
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
          <Route path="/mobile" element={<Mobile />} />
          <Route path="/laptop" element={<Laptop />} />
          <Route path="/camera" element={<Camera />} />
          <Route path="/headphone" element={<Headphone />} />
          <Route path="/watch" element={<Watch />} />
          <Route path="/book" element={<Book />} />
          <Route path="/charger" element={<Charger />} />
          <Route path="/pc" element={<PC />} />
          <Route path="/printer" element={<Printer />} />
          <Route path="/tv" element={<TV />} />
          <Route path="/other" element={<Other />} />
          {/* <Route path="/saved" element={<Saved />} /> */}
          <Route path="/order" element={<Order />} />
        </Route>

        <Route path="/login" element={<Login onAuthenticated={handleAuthenticated} />} />
        <Route
          path="/register"
          element={<Register onAuthenticated={handleAuthenticated} />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;