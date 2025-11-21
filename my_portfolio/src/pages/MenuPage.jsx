import React from "react";
import { Link, useNavigate, Outlet } from "react-router-dom";

const MenuPage = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col items-center gap-5 bg-gradient-to-r from-purple-950 via-slate-500 to-purple-950 px-2 py-1">
      <div className="flex h-[8vh] w-full items-center justify-between rounded border border-white/10 bg-white/5 backdrop-blur-[1px]">
        <h1
          onClick={handleClick}
          className="border-gradient-to-l ml-6 cursor-pointer border-b-2 border-s-violet-50 bg-gradient-to-br from-emerald-700 to-violet-50 bg-clip-text font-serif text-3xl font-bold text-transparent"
        >
          I'm Kulandaiyesu
        </h1>
        <div className="grid grid-flow-col gap-3">
          <Link
            to="home"
            className="rounded bg-transparent px-2 py-1 font-serif text-black shadow shadow-gray-400 hover:bg-slate-800 hover:text-white active:bg-purple-900"
          >
            Home
          </Link>

          <Link className="rounded bg-transparent px-2 py-1 font-serif text-black shadow shadow-gray-400 hover:bg-slate-800 hover:text-white">
            Portfolio
          </Link>
          <Link className="rounded bg-transparent px-2 py-1 font-serif text-black shadow shadow-gray-400 hover:bg-slate-800 hover:text-white">
            About
          </Link>
          <Link className="rounded bg-transparent px-2 py-1 font-serif text-black shadow shadow-gray-400 hover:bg-slate-800 hover:text-white">
            Contact
          </Link>
        </div>
        <div></div>
      </div>
      <Outlet />
    </div>
  );
};

export default MenuPage;
