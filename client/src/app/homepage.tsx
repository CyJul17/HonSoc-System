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

                <p className=" font-semibold text-lg mb-8">
                    Service ·  Excellence ·  Integrity
                </p>

                <div className="p-5">

                    <p className="text-center leading-tight"> 
                        Honoring excellence in academics, leadership, 
                        service, and character — uplifting every Phoenix 
                        in the College of Computing and Information Sciences.
                    </p>

                </div>

                <div className="py-9">
                    <button className = "bg-white text-blue-900 px-6 py-4 rounded-lg font-semibold">
                        Explore Our Services
                    </button>
                </div>
                
            </section>

        {/* Services Section */}
        <section className="px-8 py-16">

            <div className="p-7">
                
                <h2 className="text-3xl font-bold text-center mb-10 text-blue-900">
                    Our Services
                </h2>

                <p className="text-blue-900">
                    What we offer to our fellow students.
                </p>

                </div>

            

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-900">
                        Tutoring Booking
                    </h3>
                    <p className="text-gray-600">
                        Book available tutoring sessions. 
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-900">
                        Calculender
                    </h3>
                    <p className="text-gray-600">
                        View calculator rental information.
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-900">
                        Announcement Board
                    </h3>
                    <p className="text-gray-600">
                        Stay updated with the announcements. 
                    </p>
                </div>
            </div>
        </section>

        <div className="px-5 py-7 text-center">
            <button className="bg-blue-900 text-white px-6 py-4 rounded-lg font-semibold"> 
                Try our system!
            </button>
        </div>

        {/* About Us */}
        <section className="px-10 py-15">
            <h1 className="text-3xl font-bold md-3 text-blue-900"> About us </h1>
            <div className="grid grid-column md:grid-cols-3 gap-2">
                
                <div className="bg-white p-7 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-900"> Our Mission</h3>
                    <p className="text-blue-900 text-justify">
                        To cultivate academic excellence, inspire servant-leadership,
                        and provide a community where scholars support and challenge one another
                        towards growth and purpose.
                    </p>
                </div>

                <div className="justify-center">
                    <img 
                        src="/images/honsoc-logo.png"
                        alt="HonSoc Logo"
                        className="h-50 w-auto shrink-0 mx-auto"
                    />
                </div>
                
                <div className="bg-white p-7 rounded-xl shadow-sm">
                    <h3 className="text-xl font-bold mb-3 text-blue-900">
                         Our Vision 
                    </h3>
                    <p className="text-blue-900 text-justify">
                        A society of scholars, united in service and Integrity,
                        shaping a future where knowledge, compassion, and leadership
                        transform communities. 
                    </p>
                </div>

            </div>

        </section>


    </main>
    );
}