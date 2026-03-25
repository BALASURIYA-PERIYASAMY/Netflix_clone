import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '../firebase';
import MovieCard from './MovieCard';
import SkeletonLoader from './SkeletonLoader';

const MovieRow = ({ title, genre, isLargeRow }) => {
    const rowRef = useRef(null);
    const [movies, setMovies] = useState([]);
    const [isMoved, setIsMoved] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const moviesCol = collection(db, "movies");
                let q;
                if (genre) {
                    q = query(moviesCol, where("genre", "==", genre), limit(20));
                } else {
                    q = query(moviesCol, limit(20));
                }

                const snapshot = await getDocs(q);
                setMovies(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
            } catch (err) {
                console.error('Failed to fetch movies for row', err);
            } finally {
                setLoading(false);
            }
        };
        fetchMovies();
    }, [genre]);

    const handleScroll = (direction) => {
        setIsMoved(true);
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    if (loading) {
        return (
            <div className="pl-10 md:pl-14 my-8">
                <h2 className="text-[#e5e5e5] text-xl font-bold mb-4">{title}</h2>
                <div className="flex space-x-4 overflow-hidden">
                    {[...Array(6)].map((_, i) => (
                        <SkeletonLoader key={i} />
                    ))}
                </div>
            </div>
        );
    }

    if (movies.length === 0) return null;

    return (
        <div className="pl-10 md:pl-14 relative my-8 pb-4">
            <h2 className="text-[#e5e5e5] text-xl md:text-2xl font-bold mb-3 hover:text-white transition cursor-pointer inline-block group-title">
                {title} <span className="text-sm opacity-0 group-hover:opacity-100 transition inline-block translate-y-[-2px] ml-2 font-black text-[#54b9c5]">Explore All</span>
            </h2>

            <div className="group relative -ml-10 md:-ml-14 pl-10 md:pl-14">
                {/* Left Scroll Chevron */}
                <div
                    className={`absolute z-40 left-0 top-0 bottom-0 m-auto h-[100%] w-14 cursor-pointer bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center hover:bg-black/80 ${!isMoved && "hidden"}`}
                    onClick={() => handleScroll('left')}
                >
                    <ChevronLeft className="w-10 h-10 text-white hover:scale-125 transition-transform" />
                </div>

                <div
                    ref={rowRef}
                    className="flex items-center space-x-2 overflow-x-scroll no-scrollbar scroll-smooth pt-4 pb-8"
                >
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} isLargeRow={isLargeRow} />
                    ))}
                </div>

                {/* Right Scroll Chevron */}
                <div
                    className="absolute z-40 right-0 top-0 bottom-0 m-auto h-[100%] w-14 cursor-pointer bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center hover:bg-black/80"
                    onClick={() => handleScroll('right')}
                >
                    <ChevronRight className="w-10 h-10 text-white hover:scale-125 transition-transform" />
                </div>
            </div>
        </div>
    );
};

export default MovieRow;
