import React, { useState, useEffect } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { doc, updateDoc, arrayUnion, getDoc, setDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie, isLargeRow }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [addedToList, setAddedToList] = useState(false);
    const [imgError, setImgError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkList = async () => {
            if (!auth.currentUser) return;
            const userRef = doc(db, "users", auth.currentUser.uid);
            const snap = await getDoc(userRef);
            if (snap.exists() && snap.data().watchlist?.includes(movie.id)) {
                setAddedToList(true);
            }
        };
        checkList();
    }, [movie.id]);

    const handleAddToList = async () => {
        if (!auth.currentUser) {
            navigate('/login');
            return;
        }
        try {
            const userRef = doc(db, "users", auth.currentUser.uid);
            const snap = await getDoc(userRef);
            if (!snap.exists()) {
                await setDoc(userRef, { watchlist: [movie.id] });
            } else {
                await updateDoc(userRef, {
                    watchlist: arrayUnion(movie.id)
                });
            }
            setAddedToList(true);
        } catch (err) {
            console.error(err);
        }
    };

    const imgUrl = isLargeRow && movie.imgSm ? movie.imgSm : movie.img;

    // Fallback image if TMDB blocks the external hotlink
    const fallbackUrl = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop";

    return (
        <div
            className={`relative shrink-0 cursor-pointer transition-transform duration-300 ease-in-out ${isHovered ? 'z-50' : 'z-10'}`}
            style={{ width: isLargeRow ? '200px' : '260px' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => navigate(`/watch/${movie.id}`)}
        >
            <img
                src={imgError ? fallbackUrl : imgUrl}
                alt={movie.title}
                onError={() => setImgError(true)}
                className={`rounded object-cover w-full transition-all duration-300 shadow-sm hover:shadow-lg ${isLargeRow ? 'h-[300px]' : 'h-[145px]'} ${isHovered ? 'opacity-0' : 'opacity-100'}`}
            />

            {isHovered && (
                <div
                    className="absolute top-0 left-0 w-full glass-panel rounded overflow-hidden shadow-2xl z-50 transition-all duration-500 origin-bottom"
                    style={{
                        transform: 'scale(1.4) translateY(-10%)',
                        width: '100%'
                    }}
                >
                    <div className="relative h-36 bg-black">
                        {movie.trailer ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`${movie.trailer}?autoplay=1&mute=1&controls=0&modestbranding=1`}
                                className="w-full h-full object-cover pointer-events-none scale-110"
                                allow="autoplay; encrypted-media"
                                title={movie.title}
                                frameBorder="0"
                            />
                        ) : (
                            <img src={imgError ? fallbackUrl : imgUrl} alt={movie.title} className="w-full h-full object-cover" />
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#181818] to-transparent" />
                    </div>

                    <div className="p-4 bg-[#181818]">
                        <div className="flex items-center justify-between mb-4 text-white">
                            <div className="flex items-center space-x-2">
                                <button
                                    className="bg-white rounded-full p-2 hover:bg-[#e6e6e6] transition-colors"
                                    onClick={(e) => { e.stopPropagation(); navigate(`/watch/${movie.id}`); }}
                                >
                                    <Play className="w-4 h-4 text-black fill-current" />
                                </button>
                                <button
                                    className={`border-2 border-gray-500 rounded-full p-2 hover:border-white transition-colors bg-[#2a2a2a]/50 backdrop-blur-sm ${addedToList ? 'bg-white text-black border-white' : 'text-white'}`}
                                    onClick={(e) => { e.stopPropagation(); handleAddToList(); }}
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                                <button className="border-2 border-gray-500 rounded-full p-2 hover:border-white transition-colors bg-[#2a2a2a]/50 backdrop-blur-sm text-white">
                                    <ThumbsUp className="w-4 h-4" />
                                </button>
                            </div>
                            <button className="border-2 border-gray-500 rounded-full p-2 hover:border-white transition-colors bg-[#2a2a2a]/50 backdrop-blur-sm text-white">
                                <ChevronDown className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex items-center space-x-2 text-[13px] font-bold text-white mb-2 tracking-wide">
                            <span className="text-[#46d369]">98% Match</span>
                            <span className="border border-gray-600 px-1.5 py-0.5 text-gray-300 uppercase tracking-widest leading-none font-medium">{movie.limit || 16}+</span>
                            <span className="text-gray-300 font-medium">{movie.year}</span>
                            <span className="border border-gray-600 px-1 rounded text-[9px] text-gray-300 self-center">HD</span>
                        </div>

                        <div className="text-gray-300 text-xs flex items-center space-x-1.5 font-medium tracking-wide">
                            <span>{movie.genre || "Action"}</span>
                            <span className="w-1.5 h-1.5 bg-gray-600 rounded-full inline-block" />
                            <span>{movie.isSeries ? 'TV Series' : 'Movie'}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MovieCard;
