import Image from "next/image";
import Link from "next/link";
const Navbar = () => {
  return (
    <header className="bg-black/30 backdrop-blur-md border sticky top-0 z-10 border-black/20 rounded-xl shadow-lg p-6">
      <nav className="flex items-center justify-between">
        <Link href={'/'} className="flex items-center"><Image src="/icons/logo.png" alt="logo" width={24} height={24} />{" "}
        <span className="hidden md:block">DevEvents</span></Link>
        <ul className="flex flex-row justify-end">
          <Link href={"/"}>
            <li className="px-2">Home</li>
          </Link>
          <Link href={"/"}>
            <li className="px-2">Events</li>
          </Link>
          <Link href={"/"}>
            <li className="px-2">Create Event</li>
          </Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
