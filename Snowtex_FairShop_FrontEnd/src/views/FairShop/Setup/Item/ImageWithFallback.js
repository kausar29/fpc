import React, { useState } from 'react';
import ImageBaseURL from 'src/axios/ImageUrl';

const ImageWithFallback = ({ code }) => {
  const [imgSrc, setImgSrc] = useState(`${ImageBaseURL}${code}.JPG`);
  const defaultImage = `${ImageBaseURL}default-image.JPG`; // Path to your default image
  const [isHovered, setIsHovered] = useState(false);

  const handleError = () => {
    setImgSrc(defaultImage);
  };

  const handleMouseOver = () => {
    setIsHovered(true);
  };

  const handleMouseOut = () => {
    setIsHovered(false);
  };

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        width: '30px',
        height: '30px',
      }}
    >
      <img
        src={imgSrc}
        alt="No-Image"
        style={{
          width: '100%',
          height: '100%',
          transition: 'transform 0.3s ease, z-index 0.3s ease',
          transform: isHovered ? 'scale(3)' : 'scale(1)', // Maintain original size on hover
          position: 'relative',
          zIndex: 1,
        }}
        onError={handleError}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      />
      {isHovered && (
        <div
          style={{
            position: 'absolute',
            top: '100%', // Position it below the image
            left: 0,
            width: '200px', // Width of the popup
            height: '200px', // Height of the popup
            background: `url(${imgSrc}) no-repeat center center`,
            backgroundSize: 'cover',
            border: '1px solid rgba(0, 0, 0, 0.3)',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            zIndex: 1000, // Ensure it appears above other content
            transition: 'opacity 0.3s ease',
          }}
        />
      )}
    </div>
  );
};

export default ImageWithFallback;
