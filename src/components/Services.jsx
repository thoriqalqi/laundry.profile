import React from 'react';
import { Shirt, Wind, Layers, Sparkles } from 'lucide-react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            icon: <Shirt size={32} />,
            title: 'Cuci Komplit',
            desc: 'Pakaian dicuci, dikeringkan, disetrika rapi, dan dipacking wangi. Siap pakai!',
            price: 'Mulai Rp 6.000/kg'
        },
        {
            id: 2,
            icon: <Wind size={32} />,
            title: 'Cuci Kering',
            desc: 'Hanya jasa cuci dan keringkan (lipat rapi). Cocok untuk pakaian sehari-hari.',
            price: 'Mulai Rp 4.000/kg'
        },
        {
            id: 3,
            icon: <Layers size={32} />,
            title: 'Setrika Saja',
            desc: 'Anda mencuci, kami yang menyetrika. Hasil licin dan rapi sempurna.',
            price: 'Mulai Rp 4.000/kg'
        },
        {
            id: 4,
            icon: <Sparkles size={32} />,
            title: 'Satuan / Premium',
            desc: 'Perawatan khusus untuk jas, bedcover, boneka, sepatu, dan karpet.',
            price: 'Harga Bervariasi'
        }
    ];

    return (
        <section id="services" className="section services-section">
            <div className="container">
                <div className="heading-center">
                    <h4 className="section-tag">Layanan Kami</h4>
                    <h2 className="heading-title">Solusi Cucian Sesuai Kebutuhan</h2>
                    <p className="heading-subtitle">Pilih paket yang paling pas untuk Anda</p>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className="service-card">
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.desc}</p>
                            <div className="service-price">{service.price}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
