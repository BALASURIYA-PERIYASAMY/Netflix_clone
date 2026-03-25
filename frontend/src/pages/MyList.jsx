import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const MyList = () => {
    const [watchlist, setWatchlist] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWatchlist = async (user) => {
            try {
                const userDoc = await getDoc(doc(db, "users", user.uid));
                if (userDoc.exists() && userDoc.data().watchlist) {
                    const listIds = userDoc.data().watchlist;
                    // Fetch each movie config (for real apps, better to store basic movie data in the array or use 'in' queries)
                    const moviesInfo = [];
                    for (let movieId of listIds) {
                        const mDoc = await getDoc(doc(db, "movies", movieId));
                        if (mDoc.exists()) moviesInfo.push({ id: mDoc.id, ...mDoc.data() });
                    }
                    setWatchlist(moviesInfo);
                } else {
                    setWatchlist([]);
                }
            } catch (err) {
                console.error("Failed to fetch watchlist", err);
            } finally {
                setLoading(false);
            }
        };

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                fetchWatchlist(user);
            } else {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="bg-netflix-black min-h-screen">
            <Navbar />
            <div className="pt-24 px-6 md:px-14">
                <h1 className="text-3xl font-bold text-white mb-8">My List</h1>

                {loading ? (
                    <div className="text-white text-center mt-20 text-xl">Loading your list...</div>
                ) : watchlist.length === 0 ? (
                    <div className="text-gray-400 text-center mt-20 text-xl">
                        You haven't added any titles to your list yet.
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-4 gap-y-10">
                        {watchlist.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyList;
