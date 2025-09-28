import React from "react";

function Footer() {
    const currentYear = new Date().getFullYear();
    const teamMembers = [
        "Kendell Norabuena",
        "Andres Cubillas",
        "Raquel Ramos",
        "David Hoyos",
        "Joe Vilca"
    ];

    const profesor = "Joel Chavarri Becerra";

    return (
        <footer className="bg-white border-t border-gray-100 mt-8">
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="text-center">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                        Equipo
                    </h3>
                    <div className="flex flex-wrap justify-center gap-4 mb-6">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="px-4 py-2 bg-gray-50 rounded-lg">
                                <p className="text-gray-700">{member}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-gray-500">
                        Profesor: {profesor}
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;