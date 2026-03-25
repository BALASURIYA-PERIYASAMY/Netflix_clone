import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase';

const movies = [
    {
        title: "Stranger Things",
        desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments...",
        img: "https://image.tmdb.org/t/p/original/49WJfeN0moxb9IPfGn8TJqDf9tF.jpg",
        imgTitle: "https://upload.wikimedia.org/wikipedia/commons/3/38/Stranger_Things_logo.png",
        imgSm: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8TJqDf9tF.jpg",
        trailer: "https://www.youtube.com/embed/b9EkMc79ZSU",
        video: "https://www.youtube.com/embed/b9EkMc79ZSU",
        year: "2016",
        limit: 16,
        genre: "Sci-Fi",
        isSeries: true,
    },
    {
        title: "The Witcher",
        desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny...",
        img: "https://image.tmdb.org/t/p/original/jBJWaqoSCiARWtfV0GlqZrcQ335.jpg",
        imgTitle: "https://upload.wikimedia.org/wikipedia/commons/e/ea/The_Witcher_Logo.png",
        imgSm: "https://image.tmdb.org/t/p/w500/jBJWaqoSCiARWtfV0GlqZrcQ335.jpg",
        trailer: "https://www.youtube.com/embed/ndl1W4ltcmg",
        video: "https://www.youtube.com/embed/ndl1W4ltcmg",
        year: "2019",
        limit: 18,
        genre: "Action",
        isSeries: true,
    },
    {
        title: "Inception",
        desc: "A thief who steals corporate secrets through the use of dream-sharing technology...",
        img: "https://image.tmdb.org/t/p/original/s3TBrRGB1invsyVlNvVuaBLEHO0.jpg",
        imgTitle: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Inception_Logo.png",
        imgSm: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQIgZa11L.jpg",
        trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
        video: "https://www.youtube.com/embed/YoHD9XEInc0",
        year: "2010",
        limit: 12,
        genre: "Action",
        isSeries: false,
    },
    {
        title: "Breaking Bad",
        desc: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing...",
        img: "https://image.tmdb.org/t/p/original/zc0of1hJkM3tE1k23rAEEwYfPIt.jpg",
        imgTitle: "https://upload.wikimedia.org/wikipedia/commons/7/77/Breaking_Bad_logo.svg",
        imgSm: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGTn.jpg",
        trailer: "https://www.youtube.com/embed/HhesaQXLuRY",
        video: "https://www.youtube.com/embed/HhesaQXLuRY",
        year: "2008",
        limit: 18,
        genre: "Drama",
        isSeries: true,
    },
    {
        title: "Avengers: Endgame",
        desc: "After the devastating events of Infinity War, the universe is in ruins...",
        img: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
        imgTitle: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Avengers_Endgame_Logo.png",
        imgSm: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        trailer: "https://www.youtube.com/embed/TcMBFSGVi1c",
        video: "https://www.youtube.com/embed/TcMBFSGVi1c",
        year: "2019",
        limit: 12,
        genre: "Action",
        isSeries: false,
    }
];

export const seedDatabase = async () => {
    try {
        const moviesRef = collection(db, "movies");
        const snapshot = await getDocs(moviesRef);
        if (snapshot.empty) {
            console.log("Seeding Firestore with movies...");
            for (let movie of movies) {
                await addDoc(moviesRef, movie);
            }
            console.log("Firestore successfully seeded!");
        } else {
            console.log("Movies collection already exists, skipping seed.");
        }
    } catch (error) {
        console.error("Error seeding Firestore", error);
    }
};
