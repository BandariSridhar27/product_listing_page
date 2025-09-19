import React from 'react';

const Navbar: React.FC = () => {
    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <div className="text-2xl font-bold text-gray-900 cursor-pointer">
                    Product Listing
                </div>
                {/* Placeholder for Navbar links or user icons */}
            </div>
        </nav>
    );
};

export default Navbar;
