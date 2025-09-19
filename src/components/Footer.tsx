import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 px-6 mt-12">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-y-6">
        
        <div className="flex flex-col space-y-4 min-w-[120px]">
          <h3 className="font-semibold text-gray-900">Company</h3>
          <a href="#" className="text-gray-600 hover:text-gray-900">About Us</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Careers</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Blog</a>
        </div>

        <div className="flex flex-col space-y-4 min-w-[120px]">
          <h3 className="font-semibold text-gray-900">Support</h3>
          <a href="#" className="text-gray-600 hover:text-gray-900">Help Center</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Contact Us</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">FAQ</a>
        </div>

        <div className="flex flex-col space-y-4 min-w-[120px]">
          <h3 className="font-semibold text-gray-900">Legal</h3>
          <a href="#" className="text-gray-600 hover:text-gray-900">Privacy Policy</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Terms of Service</a>
        </div>

        <div className="flex flex-col space-y-4 min-w-[120px]">
          <h3 className="font-semibold text-gray-900">Follow Us</h3>
          <a href="#" className="text-gray-600 hover:text-gray-900">Facebook</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Twitter</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Instagram</a>
        </div>

      </div>
      <div className="text-center text-sm text-gray-500 mt-6">
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
