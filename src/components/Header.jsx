import "boxicons/css/boxicons.min.css";
import Spline from "@splinetool/react-spline";
export const Header = () => {
  return (
    <header
      className="flex justify-between
  items-center py-4 px-4 lg:px-20"
    >
      <h1
        className="text-3xl md:text-4xl
      lg:text-5xl font-light m-0"
      >
        MCODE
      </h1>
      <header className="w-full bg-transparent">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left side placeholder (empty since logo removed) */}
            <div></div>

            {/* Desktop links */}
            <div className="hidden md:flex md:items-center md:gap-8">
              <a
                href="#company"
                className="text-sm font-medium hover:text-gray-900"
              >
                Company
              </a>
              <a
                href="#features"
                className="text-sm font-medium hover:text-gray-900"
              >
                Features
              </a>
              <a
                href="#resources"
                className="text-sm font-medium hover:text-gray-900"
              >
                Resources
              </a>
              <a
                href="#docs"
                className="text-sm font-medium hover:text-gray-900"
              >
                Docs
              </a>
            </div>

            {/* Actions */}

            <a
              href="#signin"
              className="inline-flex items-center rounded-md bg-indigo-400 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500"
            >
              Sign in
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setOpen((s) => !s)}
              aria-expanded={open}
              aria-label="Toggle navigation"
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 hover:bg-gray-100"
            >
              {open ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile menu panel */}
          {open && (
            <div className="md:hidden mt-2 space-y-1 pb-4">
              <a
                href="#company"
                className="block px-2 py-2 text-base font-medium"
              >
                Company
              </a>
              <a
                href="#features"
                className="block px-2 py-2 text-base font-medium"
              >
                Features
              </a>
              <a
                href="#resources"
                className="block px-2 py-2 text-base font-medium"
              >
                Resources
              </a>
              <a href="#docs" className="block px-2 py-2 text-base font-medium">
                Docs
              </a>
              <div className="pt-2 border-t">
                <a
                  href="#signin"
                  className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full broder-none font-medium transition-all duration-500 hover:bg-white cursor-pointer z-50"
                >
                  Sign in
                </a>
                <button>
                  <i class="bx bx-menu"></i>
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </header>
  );
};
