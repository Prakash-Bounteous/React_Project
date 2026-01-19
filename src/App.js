import { React } from "react";
import { Route, Routes} from "react-router";
import Home from "./Pages/Home";
import About from "./Pages/About";
import ContactUs from "./Pages/ContactUs";
import Services from "./Pages/Services";
import NavBarComponent from "./Components/NavBarComponent";
import PageNotFound from "./Pages/PageNotFound";
import User from "./Pages/User";
import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/Profile";
import Settings from "./Pages/Settings";
import Login from "./Pages/Login";
import Analytics from "./Pages/Analytics";
function App() {
  return (
    // <div>
    //     <h1>
    //       My App
    //     </h1>
    // </div>
    <>
      <NavBarComponent />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />}></Route>
          <Route path="settings" element={<Settings />}></Route>
          <Route path="analytics" element={<Analytics />}></Route>
        </Route>
        <Route path="*" element={<PageNotFound />} />
        <Route path="/users/:id" element={<User />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      
    </>
  );
}

export default App;
