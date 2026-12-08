import { useState } from 'react';
import '../styles/StampImage.scss';

interface StampImageProps {
    src: string;
    alt: string;
    stampText?: string;
}

const StampImage = ({ src, alt, stampText = 'HIRED' }: StampImageProps) => {
    const [stamped, setStamped] = useState(false);

    const handleStamp = () => {
        setStamped(!stamped);
    };

    return (
        <div className="stamp-container">
            <button type="button" className="stamp-trigger" onClick={handleStamp}>
                <img
                    src={src}
                    alt={alt}
                    className={`base-image ${stamped ? 'stamped' : ''}`}
                />
            </button>
            {stamped && (
                <div className="stamp-overlay">
                    <span className="stamp-text">{stampText}</span>
                </div>
            )}
        </div>
    );
};

export default StampImage;
