import React from 'react';
import './Card.css';

const Card = ({ children, className = '', hover = true, glass = false }) => {
    return (
        <div className={`card ${hover ? 'hover-lift' : ''} ${glass ? 'glass' : ''} ${className}`}>
            {children}
        </div>
    );
};

export const CardImage = ({ src, alt, className = '' }) => (
    <img src={src} alt={alt} className={`card-img ${className}`} />
);

export const CardContent = ({ children, className = '' }) => (
    <div className={`card-content ${className}`}>
        {children}
    </div>
);

export const CardHeader = ({ title, subtitle, className = '' }) => (
    <div className={`card-header ${className}`}>
        {title && <h3 className="card-title font-serif">{title}</h3>}
        {subtitle && <p className="card-subtitle text-sm text-muted">{subtitle}</p>}
    </div>
);

export const CardFooter = ({ children, className = '' }) => (
    <div className={`card-footer ${className}`}>
        {children}
    </div>
);

export default Card;
