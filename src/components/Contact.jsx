import React from 'react';
import { MapPin, Phone, Clock, Instagram, Facebook } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-container">
                <div className="contact-info">
                    <h4 className="section-tag">Hubungi Kami</h4>
                    <h2 className="heading-title">Siap Membantu Anda</h2>
                    <p className="contact-desc">
                        Punya pertanyaan atau ingin booking layanan antar-jemput? Hubungi kami sekarang!
                    </p>

                    <div className="info-item">
                        <div className="info-icon">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h5>Alamat</h5>
                            <p>Jl. Merpati No. 12, Semarang Selatan, Kota Semarang</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-icon">
                            <Clock size={24} />
                        </div>
                        <div>
                            <h5>Jam Operasional</h5>
                            <p>Senin – Sabtu: 07.00 – 20.00 WIB</p>
                            <p>Minggu: 09.00 – 15.00 WIB</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-icon">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h5>WhatsApp / Telepon</h5>
                            <p>0812-3456-7890</p>
                        </div>
                    </div>

                    <div className="social-links">
                        <a href="#" className="social-btn"><Instagram size={20} /></a>
                        <a href="#" className="social-btn"><Facebook size={20} /></a>
                    </div>
                </div>

                <div className="contact-map">
                    {/* Placeholder for iframe map */}
                    <div className="map-placeholder">
                        <p>Peta Lokasi (Google Maps)</p>
                        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm mt-2">
                            Buka di Google Maps
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
