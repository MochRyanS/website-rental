import React from 'react';
import './TestimonialCard.css';
import { Testimonial } from '../../types';

interface TestimonialCardProps {
    testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, index) => (
            <svg
                key={index}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill={index < rating ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                className={index < rating ? 'star star--filled' : 'star'}
            >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
        ));
    };

    return (
        <div className="testimonial-card">
            <div className="testimonial-card__header">
                <img
                    src={testimonial.image}
                    alt={testimonial.customerName}
                    className="testimonial-card__avatar"
                />
                <div className="testimonial-card__info">
                    <h4 className="testimonial-card__name">{testimonial.customerName}</h4>
                    <span className="testimonial-card__vehicle">{testimonial.vehicleName}</span>
                </div>
            </div>

            <div className="testimonial-card__rating">
                {renderStars(testimonial.rating)}
            </div>

            <p className="testimonial-card__comment">"{testimonial.comment}"</p>

            <span className="testimonial-card__date">{testimonial.date}</span>
        </div>
    );
};

export default TestimonialCard;