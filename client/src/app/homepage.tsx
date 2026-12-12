import NavBar from "@/components/Navbar";

export default function Home() {
    return(
        <main className = "min-h-screen bg-gray-50">
            <NavBar />

            {/* Hero section */}
            <section className="px-8 py-24 text-center bg-blue-900 text-white">
                <h1 className="text-4xl font-bold mb-4">
                    CCIS Honor Society
                </h1>

                <p className="text-lg mb-8">
                    Service | Excellence | Integrity
                </p>

                <button className = "bg-white text-blue-900 px-6 py-4 rounded-lg font-semibold">
                    Explore Our Services
                </button>
            </section>

        {/* Services Section */}
        <section className="px-8 py-16">
            <h2 className="text-3xl font-bold text-center mb-10">
                Our Services
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3">
                        Tutoring Booking
                    </h3>
                    <p className="text-grey-600">
                        Book available tutoring sessions. 
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3">
                        Calculender
                    </h3>
                    <p className="text-gray-600">
                        View calculator rental information.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3">
                        Announcement Board
                    </h3>
                    <p className="text-gray-600">
                        Stay updated with the announcements. 
                    </p>
                </div>

                <div className="px-5 py-7 text center">
                    <button className="bg-blue-900 text-white px-6 py-4 rounded-lg font-semibold"> 
                        Try our system!
                    </button>
                </div>

            </div>
        </section>
    </main>
    );
}