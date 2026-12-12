import type { ReactElement } from "react";

const NavBar = (): ReactElement => {
    return (
        <nav className="text-blue-900 flex items-center justify-between px-8 py-4 bg-white shadow-sm">
            <h1 className="text-xl font-bold">
                CCIS Honor Society
            </h1>

            <div className="hidden md:flex gap-6">
                <a href="/"> Home </a>
                <a href="/about"> About </a>
                <a href="/tutoring"> Tutoring </a>
                <a href="/calculator-rental"> Calculator Rental </a>
                <a href="/announcements"> Announcements</a>
            </div>
        </nav>
    );
};

export default NavBar;