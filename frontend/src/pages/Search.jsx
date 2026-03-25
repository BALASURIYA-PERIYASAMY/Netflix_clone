import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import { Search as SearchIcon } from 'lucide-react';
import { collection, getDocs, query, orderBy, startAt, endAt } from 'firebase/firestore';
import { db } from '../firebase';

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchResults = async () => {
            if (searchQuery.trim().length > 0) {
                setLoading(true);
                try {
                    // Simple string prefix search in Firestore
                    const q = query(
                        collection(db, "movies"),
                        orderBy("title"),
                        startAt(searchQuery),
                        endAt(searchQuery + '\uf8ff')
                    );
                    const snapshot = await getDocs(q);
                    setResults(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            } else {
                setResults([]);
            }
        };

        const delayDebounceFn = setTimeout(() => {
            fetchResults();
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    return (
        <div className="bg-netflix-black min-h-screen">
            <Navbar />
            <div className="pt-24 px-6 md:px-14">
                <div className="relative w-full max-w-2xl mx-auto mb-10">
                    <SearchIcon className="absolute left-4 top-3 text-gray-400 w-6 h-6" />
                    <input
                        type="text"
                        placeholder="Search movies exact title..."
                        className="w-full bg-[#333] text-white rounded text-lg py-3 pl-12 pr-4 outline-none focus:bg-[#444] transition"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus
                    />
                </div>

                {loading ? (
                    <div className="text-white text-center text-xl mt-10">Searching...</div>
                ) : results.length > 0 ? (
                    <div>
                        <h2 className="text-gray-400 text-xl font-semibold mb-6">Explore titles related to: "{searchQuery}"</h2>
                        <div className="flex flex-wrap gap-4">
                            {results.map((movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            ))}
                        </div>
                    </div>
                ) : searchQuery.length > 0 ? (
                    <div className="text-gray-400 text-center text-xl mt-10">
                        No results found for "{searchQuery}". (Note: case sensitive for Firestore prefix search)
                    </div>
                ) : null}
            </div>
        </div>
    );
};

export default Search;
