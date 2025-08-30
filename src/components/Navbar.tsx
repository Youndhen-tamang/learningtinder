import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className=" font-montserrat   bg-white text-black px-6 py-4 shadow-md ">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="text-2xl font-bold">
          <Image src="/Learning.TD.png" width={150} height={150} alt="Logo"/>
        </div>

        {/* Navigation Links */}
        <ul className=" hidden md:flex space-x-6 text-md text-gray-700  ">
          <Link href={'/'}><li className="hover:text-gray-500 cursor-pointer transition">Home</li></Link>
          <li className="hover:text-gray-500 cursor-pointer transition">Chat</li>
          <li className="hover:text-gray-500 cursor-pointer transition">Match</li>
        </ul>

        {/* Search Input */}
        <div className="flex-1 mx-6 max-w-xs">
          <input
            type="text"
            placeholder="What you need?"
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Right Side */}
        <ul className="hidden md:flex space-x-6 text-md  text-gray-700">
          <li className="hover:text-gray-500 cursor-pointer transition">Notification</li>
         <Link href={"/profile"}> <li className="hover:text-gray-500 cursor-pointer transition">Profile</li></Link>
        </ul>

        {/* Mobile menu button (optional) */}
        {/* <div className="md:hidden">Menu</div> */}
      </div>
    </nav>
  );
}
