import React from "react";

const Footer = () => {
    return (
        <footer className="bg-white mt-12">
            <div className="container mx-auto px-6 py-4 text-center text-gray-600">
                <p>&copy; {new Date().getFullYear()} ReactShop. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;