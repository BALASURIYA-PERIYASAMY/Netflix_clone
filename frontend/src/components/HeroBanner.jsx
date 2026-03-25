import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';

const HeroBanner = ({ type }) => {
    const [movie, setMovie] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const getRandomMovie = async () => {
            try {
                const moviesCol = collection(db, "movies");
                let q;
                if (type === 'series') {
                    q = query(moviesCol, where("isSeries", "==", true), limit(10));
                } else if (type === 'movie') {
                    q = query(moviesCol, where("isSeries", "==", false), limit(10));
                } else {
                    q = query(moviesCol, limit(10));
                }

                const snapshot = await getDocs(q);
                const moviesList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                if (moviesList.length > 0) {
                    const randomIndex = Math.floor(Math.random() * moviesList.length);
                    setMovie(moviesList[randomIndex]);
                }
            } catch (err) {
                console.error("Failed to fetch featured movie", err);
            }
        };
        getRandomMovie();
    }, [type]);

    if (!movie) {
        return <div className="w-full h-[85vh] bg-[#141414] animate-pulse" />;
    }

    return (
        <div
            className="relative w-full h-[85vh] bg-cover bg-center transition-all duration-[2s] ease-in-out"
            style={{ backgroundImage: `url(${movie.img})` }}
        >
            <div className="absolute top-0 left-0 w-[60%] h-full netflix-gradient-left z-0" />
            <div className="absolute bottom-0 left-0 w-full h-[30vh] netflix-gradient-bottom z-0" />

            <div className="absolute bottom-[25%] left-10 md:left-14 flex flex-col justify-end w-[90%] md:w-[45%] lg:w-[35%] space-y-5 z-10 transition-all duration-700">
                {movie.imgTitle ? (
                    <>
                        <img
                            src={movie.imgTitle}
                            alt="movie-title"
                            className="w-[85%] max-w-[450px] mb-2 object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
                            onError={(e) => { e.target.style.display = 'none'; document.getElementById('hero-title-fallback').style.display = 'block'; }}
                        />
                        <h1 id="hero-title-fallback" className="text-6xl md:text-7xl font-extrabold text-white mb-2 text-shadow-netflix tracking-tight drop-shadow-2xl" style={{ display: 'none' }}>{movie.title}</h1>
                    </>
                ) : (
                    <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-2 text-shadow-netflix tracking-tight drop-shadow-2xl">{movie.title}</h1>
                )}
                <p className="text-[17px] md:text-lg font-medium text-white drop-shadow-xl line-clamp-3 leading-snug">
                    {movie.desc}
                </p>
                <div className="flex items-center space-x-4 mt-6">
                    <button
                        className="flex items-center justify-center space-x-2 bg-white text-black px-8 py-2.5 rounded hover:bg-white/70 transition-colors duration-200 font-bold text-[1.1rem]"
                        onClick={() => navigate(`/watch/${movie.id}`)}
                    >
                        <Play className="w-7 h-7 fill-current" />
                        <span>Play</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 bg-[#6d6d6eb3] text-white px-8 py-2.5 rounded hover:bg-[#6d6d6e66] transition-colors duration-200 font-bold text-[1.1rem]">
                        <Info className="w-7 h-7" />
                        <span>More Info</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
