import React from 'react';
import './CTAButton.css';

interface CTAButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'normal' | 'large';
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

const CTAButton: React.FC<CTAButtonProps> = ({
    children,
    variant = 'primary',
    size = 'normal',
    onClick,
    disabled = false,
    className = ''
}) => {
    return (
        <button
            className={`cta-button cta-button--${variant} cta-button--${size} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default CTAButton;