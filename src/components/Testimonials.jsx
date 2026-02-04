import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: "Ibu Ani",
            role: "Ibu Rumah Tangga",
            content: "Langganan di sini sudah 2 tahun. Pakaian selalu wangi, rapi, dan nggak pernah ada yang hilang. Recommended banget!",
            stars: 5
        },
        {
            id: 2,
            name: "Budi Santoso",
            role: "Mahasiswa",
            content: "Sebagai anak kos, Resik Laundry penyelamat banget. Harganya pas di kantong mahasiswa, bisa antar jemput juga.",
            stars: 5
        },
        {
            id: 3,
            name: "Pak Herman",
            role: "Pengusaha",
            content: "Cuci jas dan sepatu di sini hasilnya memuaskan. Bersih detail dan tidak merusak bahan. Pelayanannya juga ramah.",
            stars: 5
        }
    ];

    return (
        <section className="section testimonials-section">
            <div className="container">
                <div className="heading-center">
                    <h4 className="section-tag">Kata Mereka</h4>
                    <h2 className="heading-title">Apa Kata Pelanggan Kami?</h2>
                </div>

                <div className="testimonials-grid">
                    {reviews.map((review) => (
                        <div key={review.id} className="review-card">
                            <div className="stars">
                                {[...Array(review.stars)].map((_, i) => (
                                    <Star key={i} size={18} fill="#FFB400" stroke="#FFB400" />
                                ))}
                            </div>
                            <p className="review-content">"{review.content}"</p>
                            <div className="review-author">
                                <div className="author-avatar">
                                    {/* Initials avatar */}
                                    {review.name.charAt(0)}
                                </div>
                                <div className="author-info">
                                    <h5 className="author-name">{review.name}</h5>
                                    <span className="author-role">{review.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
