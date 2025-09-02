import React from "react";
import { Menu, Gamepad2, Newspaper, Search, User } from "lucide-react";
function Search1(){
    return(
    <div className="mt-6 flex items-center bg-white rounded-xl px-4 py-2 w-full max-w-md">
<input
type="text"
placeholder="Search games, reviews, news..."
className="flex-1 bg-transparent outline-none text-black"
/>
<button className="ml-2 px-4 py-2 bg-yellow-400 rounded-lg font-bold text-black hover:bg-red-500 transition">
Search
</button>
</div>)

}

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-purple-800 via-black to-purple-900 shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-white font-extrabold text-xl tracking-wide cursor-pointer">
          <Gamepad2 className="w-6 h-6 text-yellow-400" />
          <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
            Bharat Gaming News
          </span>
        </div>

        {/* Nav Links */}
        <ul className="hidden ml-[400px] md:flex items-center gap-8 text-white font-medium">
          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Home
          </li>
          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            News
          </li>
          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Reviews
          </li>
          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Esports
          </li>
          <li className="hover:text-yellow-400 transition duration-300 cursor-pointer">
            Community
          </li>
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-4 text-white">
          <Search  className="w-5 h-5 cursor-pointer hover:text-yellow-400 transition" /> 
          <User className="w-10 h-10 cursor-pointer hover:text-yellow-400 transition" />
          <Menu className="w-6 h-6 cursor-pointer md:hidden hover:text-yellow-400 transition" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
