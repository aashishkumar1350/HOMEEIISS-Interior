import React from 'react';
import './ThreeSixtySection.css';

const ThreeSixtyIframe: React.FC = () => {
  return (
    <section className="three-sixty">
      <h2>360° Virtual Tour</h2>
      <div className="iframe-container">
        <iframe
          title="360 Virtual Tour"
          src="https://kuula.co/share/7qTxC"
          width="100%"
          height="500"
          frameBorder="0"
          allow="xr-spatial-tracking; gyroscope; accelerometer; magnetometer; fullscreen"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
};

export default ThreeSixtyIframe;



