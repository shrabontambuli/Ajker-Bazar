import { Outlet } from "react-router";
import LeftSide from "./Layout/LeftSide/LeftSide";
import Navbar from "./Layout/Navbar/Navbar";
import RightSide from "./Layout/RightSide/RightSide";
import Footer from "./Layout/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <div className="flex justify-between">
        <LeftSide />
        <Outlet />
        <RightSide />
      </div>
      <Footer />
    </>
  );
}

export default App;
