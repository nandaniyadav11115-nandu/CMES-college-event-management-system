import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context";

const Header = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 text-gray-800 shadow-sm sticky top-0 z-50">
      <div className="w-full px-4 py-3 flex justify-between items-center">
        {/* Left side - Logo + Toggle */}
        <div className="flex items-center gap-3">
          <button
            className="text-gray-600 hover:text-indigo-600 focus:outline-none md:hidden transition-colors"
            onClick={toggleSidebar}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>

          <Link to="/home" className="flex items-center text-2xl font-bold tracking-tight">
            <img
              src="/general-logo.png"
              alt="CMS Logo"
              className="h-9 w-9 rounded-xl mr-2 object-cover shadow-sm"
            />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">CEMS</span>
          </Link>
        </div>

        {/* Right side - User Info */}
        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4">
              <Link to="/profile" className="flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded-md transition duration-300">
                {user.photo ? (
                  <img 
                    src={user?.photo} 
                    alt="Profile" 
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-100"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold uppercase shadow-sm">
                    {user.firstName?.charAt(0) || "U"}
                  </div>
                )}
                <span className="hidden md:inline font-medium text-gray-700">
                  {user.firstName || "User"}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="bg-gray-50 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-md transition duration-300 border border-gray-200 flex items-center gap-2 shadow-sm hover:shadow"
              >
                <span className="hidden md:inline">Logout</span>
                <svg
                  className="w-5 h-5 md:hidden"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 16l4-4m0 0l-4-4m4 4H9"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 4H6a2 2 0 00-2 2v12a2 2 0 002 2h7"
                  />
                </svg>
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-lg hover:shadow-lg hover:opacity-90 transition duration-300 font-medium"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
