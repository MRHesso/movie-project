import { useNavigate } from "react-router";

type ApiProps = {
  setSearchTerm: string;
  setGenreId: number;
};

function Navbar({ setSearchTerm, setGenreId }: ApiProps) {
  const navigate = useNavigate();

  return (
    <div className="">
      <nav className="bg-[#1f1c1c]">
        <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
          <div className="relative flex h-16 items-center justify-between">
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white"
                  onClick={() => {
                    navigate("/");
                    setGenreId(0);
                  }}
                >
                  HOME
                </a>
                <a
                  href="#"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => {
                    navigate("/action");
                    setGenreId(28); // Genre ID for Action
                  }}
                >
                  Action
                </a>
                <a
                  href="#"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => {
                    navigate("/romantic");
                    setGenreId(10749);
                  }}
                >
                  Romantic
                </a>
                <a
                  href="#"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => {
                    navigate("/comedia");
                    setGenreId(35);
                  }}
                >
                  Comedia
                </a>
                <a
                  href="#"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => {
                    navigate("/favorite");
                  }}
                >
                  Favorite
                </a>
              </div>
            </div>
            <div className="md:flex gap-[20px] mx-auto">
              <input
                type="text"
                placeholder="Search.."
                className="p-2 rounded-lg bg-white text-black"
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setGenreId(null); // Reset genre when searching
                }}
              />
              <button
                className="text-white bg-red-500  text-sm w-[100px] rounded-[40pxpx] ml-[30px] mt-[20px]"
                onClick={() => {
                  navigate("/signin");
                }}
              >
                SIGN-IN
              </button>
            </div>
          </div>
        </div>
        <div className="sm:hidden" id="mobile-menu">
          <div className="space-y-3 px-2 pt-3 pb-5 ">
            <a
              href="#"
              className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white block"
              onClick={() => {
                navigate("/");
                setGenreId(null);
              }}
            >
              HOME
            </a>
            <a
              href="#"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 block hover:bg-gray-700 hover:text-white"
              onClick={() => {
                navigate("/action");
                setGenreId(28); // Genre ID for Action
              }}
            >
              Action
            </a>
            <a
              href="#"
              className="rounded-md px-3 py-2 text-sm font-medium block text-gray-300 hover:bg-gray-700 hover:text-white"
              onClick={() => {
                navigate("/romantic");
                setGenreId(10749);
              }}
            >
              Romantic
            </a>
            <a
              href="#"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white block"
              onClick={() => {
                navigate("/comedia");
                setGenreId(35);
              }}
            >
              Comedia
            </a>

            <a
              href="#"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 block hover:text-white"
              onClick={() => {
                navigate("/favorite");
              }}
            >
              favorite
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
