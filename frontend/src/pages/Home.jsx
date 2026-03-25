import React from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';

const Home = () => {
    return (
        <div className="bg-netflix-black min-h-screen pb-10">
            <Navbar />
            <HeroBanner />

            <div className="-mt-20 md:-mt-32 relative z-20">
                <MovieRow title="Netflix Originals" isLargeRow={true} genre="Sci-Fi" />
                <MovieRow title="Trending Now" genre="Action" />
                <MovieRow title="Top Rated" genre="Drama" />
                <MovieRow title="Action Movies" genre="Action" />
                <MovieRow title="Sci-Fi & Fantasy" genre="Sci-Fi" />
            </div>
        </div>
    );
};

export default Home;
