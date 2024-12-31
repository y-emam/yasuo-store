import Image from 'next/image';
import React, { useState } from 'react';

const ProductImageSlider = ({ images, handleImageClick }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const visibleImages = 3; // Maximum number of images visible at a time

    const handleNext = () => {
        if (currentIndex < images.length - visibleImages) {
            setCurrentIndex((prevIndex) => prevIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prevIndex) => prevIndex - 1);
        }
    };

    return (
        <div className="slider-container w-full max-w-lg mx-auto relative overflow-hidden">
            {/* Images Wrapper */}
            <div
                className="slider flex transition-transform duration-300"
                style={{ transform: `translateX(-${currentIndex * (100 / visibleImages)}%)` }}
            >
                {images.map((image, index) => (
                    <Image
                        key={index}
                        src={`/assets/products/${image.image_url}`}
                        width={320}
                        height={320}
                        alt={`Product ${index + 1}`}
                        className="w-1/3 flex-shrink-0 object-cover cursor-pointer"
                        onClick={() => handleImageClick(image.image_url)}
                    />
                ))}
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-black text-white font-bold cursor-pointer px-3 py-2 rounded-sm hover:bg-gray-700"
                disabled={currentIndex === 0}
            >
                ‹
            </button>
            <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white font-bold cursor-pointer px-3 py-2 rounded-sm hover:bg-gray-700"
                disabled={currentIndex >= images.length - visibleImages}
            >
                ›
            </button>
        </div>
    );
};

export default ProductImageSlider;
