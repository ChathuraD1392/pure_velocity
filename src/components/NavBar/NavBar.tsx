import { PiMapPinBold } from "react-icons/pi";
import { navItems } from "./NavBarItems";
import logo from "../../assets/images/Icon white @300x.png";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <nav className="flex justify-between items-center pr-4 pl-12 p-2 bg-transparent absolute z-10 w-full mb-5">
        <Link to="/">
          <img src={logo} alt="logo" className="w-25" />
        </Link>
        <ul className="flex space-x-4 text-white">
          {navItems.map((item) => (
            <Link
              to={item.to}
              key={item.id}
              className="p-1 pl-2 pr-2 hover:p-1 hover:pl-2 hover:pr-2 hover:text-black hover:bg-zinc-300 rounded  cursor-pointer"
            >
              {item.label}
            </Link>
          ))}
        </ul>
        <button className="border-white outline p-2 pl-3 pr-3 rounded text-white flex items-center">
          <span className="mr-2">Our Location</span>
          <PiMapPinBold />
        </button>
      </nav>
    </>
  );
};

export default NavBar;
