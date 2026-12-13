import type { ReactElement } from "react";

const NavBar = (): ReactElement => {
    return (
        <nav className="sticky top-0 z-50 text-blue-900 flex items-center justify-between px-8 py-4 bg-white shadow-sm">
            <a href="/" className="flex items-center gap-3">
                <img 
                    src="/images/honsoc-logo.png" 
                    alt="Honor Society logo"
                    className="h-15 w-auto shrink-0"
                    width={40}
                    height={40}
                />
                <h1 className="text-xl font-bold text-[#0B3D91]"> CCIS Honor Society</h1>
            </a>
            

            <div className="hidden md:flex gap-6">
                <a href="/"> Home </a>
                <a href="/about"> About </a>
                <a href="/tutoring"> Tutoring </a>
                <a href="/calculator-rental"> Calculator Rental </a>
                <a href="/announcements"> Announcements</a>
            </div>

            <div className="hidden md:flex gap-2">
                <button className="bg-blue-900 text-white px-7 py-4 rounded-lg font-semibold">
                    Login
                </button>
                <button className="bg-yellow-400 text-blue-900 px-7 py-4 rounded-lg font-semibold">
                    Sign-up
                </button>
            </div>
        </nav>
    );
};

export default NavBar;