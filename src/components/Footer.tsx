import '../assets/css/footer.css';
const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-col">
                <h3>nrd.apparel</h3>
                <p className="footer-text">
                    This is the space to introduce your brand. Briefly explain your core
                    values and what makes your store unique.
                </p>
                <div className="social-icons"></div>
            </div>

            <div className="footer-col">
                <h4>Categories</h4>
                <ul>
                    <li><a href="#">Women</a>
                    <a href="#">Top</a>
                    <a href="#"> bottom</a></li>
                    <li><a href="#">Men</a></li>
                    <li><a href="#">Accessories</a></li>
                    <li><a href="#">Sale</a></li>
                </ul>
            </div>

            <div className="footer-col">
                <h4>Shop Policies</h4>
                <ul>
                    <li><a href="#">Refund Policy</a></li>
                    <li><a href="#">Shipping Policy</a></li>
                    <li><a href="#">Terms & Conditions</a></li>
                </ul>
            </div>

            <div className="footer-col">
                <h4>Newsletter</h4>
                <p className="newsletter-text">
                    Subscribe and get 10% off your first order.
                </p>
                <input
                    type="email"
                    placeholder="Enter your email*"
                    className="newsletter-input"
                />
                <button className="btn-subscribe">Subscribe</button>
            </div>
        </footer>
    );
};
export default Footer;