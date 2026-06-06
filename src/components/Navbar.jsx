const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow-md">

      {/* Left Section */}
    <div className="flex items-center gap-4">

        <button>
        ☰
        </button>

        <h1 className="text-2xl font-bold text-red-600">
        YouTube
        </h1>

    </div>

      <input
        type="text"
        placeholder="Search"
        className="border px-4 py-2 rounded-full w-96"
      />

      {/* Right Section */}
    <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Login
    </button>

    </nav>
  );
};

export default Navbar;