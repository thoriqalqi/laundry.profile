import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import './Hero.css';
import laundryStack from '../assets/laundry-stack.png';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="badge">
                        <Sparkles size={16} className="icon-pulse" /> #1 Laundry Terpercaya di Semarang
                    </div>
                    <h1 className="hero-title">
                        Pakaian Bersih, <br />
                        <span className="highlight">Wangi & Rapi</span> <br />
                        Tanpa Ribet.
                    </h1>
                    <p className="hero-subtitle">
                        Serahkan cucian kotor Anda kepada kami. Proses cepat, harga bersahabat, dan gratis antar-jemput untuk area terdekat.
                    </p>
                    <div className="hero-actions">
                        <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            Pesan Sekarang <ArrowRight size={20} />
                        </a>
                        <a href="#services" className="btn btn-secondary">
                            Lihat Layanan
                        </a>
                    </div>

                    <div className="stats">
                        <div className="stat-item">
                            <span className="stat-number">5k+</span>
                            <span className="stat-label">Pelanggan Puas</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">24</span>
                            <span className="stat-label">Jam Proses Cepat</span>
                        </div>
                    </div>
                </div>

                <div className="hero-image">
                    {/* Abstract Circle Decoration */}
                    <div className="circle-bg"></div>
                    <img
                        src={laundryStack}
                        alt="Tumpukan baju bersih"
                        className="hero-img-main"
                    />
                    <div className="floating-card">
                        <span className="check-icon">✓</span>
                        <div>
                            <strong>Higienis</strong>
                            <p>Deterjen Premium</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
