import React from 'react';
import { Truck, Clock, ShieldCheck } from 'lucide-react';
import './Features.css';

const Features = () => {
    return (
        <section className="section features-section">
            <div className="container">
                <div className="features-grid">
                    <div className="feature-item">
                        <div className="feature-icon mb-4">
                            <Truck size={40} />
                        </div>
                        <h3 className="feature-title">Antar Jemput Gratis</h3>
                        <p className="feature-text">Tidak perlu repot keluar rumah. Kami jemput dan antar cucian Anda (S&K berlaku).</p>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon mb-4">
                            <Clock size={40} />
                        </div>
                        <h3 className="feature-title">Proses Cepat 24 Jam</h3>
                        <p className="feature-text">Standar pengerjaan kami adalah 1 hari selesai. Butuh lebih cepat? Ada layanan kilat!</p>
                    </div>

                    <div className="feature-item">
                        <div className="feature-icon mb-4">
                            <ShieldCheck size={40} />
                        </div>
                        <h3 className="feature-title">Jaminan Kebersihan</h3>
                        <p className="feature-text">Setiap potong pakaian diperiksa teliti. Hilang atau rusak? Kami ganti rugi sesuai ketentuan.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
