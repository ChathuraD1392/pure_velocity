import { SlArrowRight } from "react-icons/sl";
import { navItems } from "./NavBarItems";

const NavBar = () => {
  return (
    <>
      <nav className="flex justify-between items-center ml-3 mr-3 p-2 mt-2">
        <h3 className="logo">PURE VELOCITY</h3>
        <ul className="flex space-x-4 text-white">
          {navItems.map((item, index) => (
            <li
              key={index}
              className="p-1 pl-2 pr-2 hover:p-1 hover:pl-2 hover:pr-2 hover:text-blue-400  cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>
        <button className="border-white outline p-2 rounded text-white flex items-center">
          <span className="mr-2">Open Location</span>
          <SlArrowRight />
        </button>
      </nav>
    </>
  );
};

export default NavBar;
