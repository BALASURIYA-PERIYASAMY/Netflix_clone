import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Bell, User as UserIcon, LogOut } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-colors duration-500 ${isScrolled ? 'bg-[#141414]' : 'bg-transparent bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="flex items-center justify-between px-10 md:px-14 py-4">
                {/* Left Side */}
                <div className="flex items-center space-x-10">
                    <Link to="/">
                        <h1 className="text-[#E50914] text-4xl font-black tracking-wide cursor-pointer hover:scale-105 transition-transform">NETFLIX</h1>
                    </Link>
                    <div className="hidden lg:flex space-x-5 text-sm font-semibold transition duration-300">
                        <Link to="/" className="text-white hover:text-gray-300 transition-colors">Home</Link>
                        <Link to="/" className="text-[#e5e5e5] hover:text-gray-400 cursor-pointer transition-colors">TV Shows</Link>
                        <Link to="/" className="text-[#e5e5e5] hover:text-gray-400 cursor-pointer transition-colors">Movies</Link>
                        <Link to="/" className="text-[#e5e5e5] hover:text-gray-400 cursor-pointer transition-colors">New & Popular</Link>
                        <Link to="/mylist" className="text-[#e5e5e5] hover:text-gray-400 cursor-pointer transition-colors">My List</Link>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center space-x-6 text-white">
                    <Link to="/search">
                        <Search className="w-6 h-6 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110" />
                    </Link>
                    <Link to="/" className="hidden md:block text-sm cursor-pointer hover:text-gray-300 transition-colors">Kids</Link>
                    <Bell className="w-6 h-6 cursor-pointer hover:text-gray-300 transition-transform hover:scale-110" />

                    <div
                        className="flex items-center space-x-2 cursor-pointer relative"
                        onMouseEnter={() => setShowDropdown(true)}
                        onMouseLeave={() => setShowDropdown(false)}
                    >
                        <img
                            src={"https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"}
                            alt="Profile"
                            className="w-8 h-8 rounded-md shrink-0 object-cover"
                        />
                        {showDropdown && (
                            <div className="absolute top-10 right-0 glass-panel rounded-md w-48 flex flex-col py-2 animate-in slide-in-from-top-2 fade-in duration-200">
                                <div className="px-4 py-3 hover:bg-[#333] transition-colors flex items-center space-x-3 font-medium">
                                    <UserIcon className="w-5 h-5 text-gray-300" />
                                    <span>Manage Profile</span>
                                </div>
                                <div
                                    className="px-4 py-3 hover:bg-[#333] transition-colors flex items-center space-x-3 font-medium border-t border-[#333]"
                                    onClick={handleLogout}
                                >
                                    <LogOut className="w-5 h-5 text-gray-300" />
                                    <span>Sign out of Netflix</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
