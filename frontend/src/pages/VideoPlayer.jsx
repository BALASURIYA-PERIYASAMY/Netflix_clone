import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const VideoPlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const docRef = doc(db, "movies", id);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setMovie({ id: docSnap.id, ...docSnap.data() });
                }
            } catch (err) {
                console.error("Error fetching video", err);
            }
        };
        fetchMovie();
    }, [id]);

    if (!movie) return <div className="bg-black w-screen h-screen" />;

    return (
        <div className="w-screen h-screen bg-black relative">
            <div
                className="absolute top-6 left-6 z-50 flex items-center space-x-2 text-white cursor-pointer hover:text-gray-300 transition bg-black/50 p-2 rounded"
                onClick={() => navigate(-1)}
            >
                <ArrowLeft className="w-8 h-8" />
                <span className="text-xl font-bold">Back</span>
            </div>
            <iframe
                width="100%"
                height="100%"
                src={`${movie.video || movie.trailer}?autoplay=1`}
                title={movie.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full object-cover"
            />
        </div>
    );
};

export default VideoPlayer;
