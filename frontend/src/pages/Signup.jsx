import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            // Firebase automatically signs the user in after registration
            navigate('/');
        } catch (err) {
            setError(err.message || 'An error occurred during signup');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative h-screen w-screen bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/d1532433-07b1-4e39-a920-0f08b81a489e/67033404-2df8-42e0-a5a0-4c8288b4da2c/US-en-20231120-popsignuptwoweeks-perspective_alpha_website_large.jpg')] bg-cover bg-center">
            <div className="absolute top-0 left-0 w-full h-full bg-black/50 netflix-bg-shadow" />
            <div className="absolute top-0 left-0 p-6 z-10 w-full flex justify-between">
                <h1 className="text-red-600 text-4xl font-bold logo">NETFLIX</h1>
                <Link to="/login" className="bg-netflix-red text-white px-4 py-1 rounded font-semibold">Sign In</Link>
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
                <form className="bg-black/80 rounded p-10 flex flex-col space-y-6 w-full max-w-lg mt-10" onSubmit={handleSignup}>
                    <h1 className="text-3xl font-bold mb-4">Sign Up</h1>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <input
                        type="email"
                        placeholder="Email address"
                        className="w-full bg-[#333] rounded px-4 py-3 outline-none focus:bg-[#444]"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full bg-[#333] rounded px-4 py-3 outline-none focus:bg-[#444]"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                    />
                    <button
                        className="w-full bg-netflix-red text-white p-3 rounded font-bold hover:bg-red-700 transition disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? 'Creating account...' : 'Get Started'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signup;
