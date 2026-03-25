import React from 'react';

const SkeletonLoader = () => {
    return (
        <div className="shrink-0 animate-pulse bg-[#222] rounded-md h-40 w-[260px] mr-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#333] to-transparent w-full h-full -translate-x-full animate-[shimmer_1.5s_infinite]" />
        </div>
    );
};

export default SkeletonLoader;
