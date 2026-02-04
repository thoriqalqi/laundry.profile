import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container about-container">
                <div className="about-image-wrapper">
                    <img
                        src="https://images.unsplash.com/photo-1517677208171-0bc67429de01?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Interior Laundry Bersih"
                        className="about-image"
                    />
                    <div className="experience-badge">
                        <span className="years">5+</span>
                        <span>Tahun<br />Pengalaman</span>
                    </div>
                </div>

                <div className="about-content">
                    <h4 className="section-tag">Tentang Kami</h4>
                    <h2 className="heading-title">Mitra Kebersihan Keluarga Anda</h2>
                    <p className="about-text">
                        Berdiri sejak 2018, <strong>Resik Laundry</strong> hadir dengan visi sederhana: membantu keluarga Indonesia menikmati waktu berkualitas tanpa pusing memikirkan cucian kotor.
                    </p>
                    <p className="about-text">
                        Kami menggunakan teknologi pencucian modern dan deterjen ramah lingkungan yang tidak hanya membersihkan noda, tapi juga merawat serat kain agar pakaian kesayangan Anda tetap awet.
                    </p>

                    <ul className="about-list">
                        <li>✓ Tim profesional & terlatih</li>
                        <li>✓ Menggunakan air PDAM yang difilter</li>
                        <li>✓ Garansi cuci ulang jika tidak bersih</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
