import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <h3>Resik Laundry</h3>
                    <p>Solusi cucian bersih, wangi, dan rapi untuk keluarga Indonesia.</p>
                </div>
                <div className="footer-copyright">
                    <p>&copy; {new Date().getFullYear()} Resik Laundry. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
