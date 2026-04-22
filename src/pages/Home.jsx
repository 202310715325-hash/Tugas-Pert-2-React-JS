export default function Home() {
    return (
        <div>
            {/* Hero Section */}
            <section className="py-5 text-center container">
                <div className="row py-lg-5">
                    <div className="col-lg-6 col-md-8 mx-auto">
                        <h1 className="display-3 fw-bold">📚 Welcome to BookStore</h1>
                        <p className="lead text-body-secondary mb-4">Discover amazing books across all genres. From classics to modern bestsellers, find your next favorite read here.</p>
                        <div>
                            <a href="#" className="btn btn-primary btn-lg me-2">Browse Books</a>
                            <a href="#" className="btn btn-secondary btn-lg">Learn More</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Books */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h2 className="text-center mb-5">⭐ Featured Books</h2>
                    <div className="row g-4">
                        {/* Book 1 */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src="https://picsum.photos/300/400?random=1" className="card-img-top" alt="Book 1" />
                                <div className="card-body">
                                    <h5 className="card-title">Atomic Habits</h5>
                                    <p className="card-text text-muted">by James Clear</p>
                                    <p className="card-text">Transform your life with small habits that lead to remarkable results.</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-primary fw-bold">$15.99</span>
                                        <a href="#" className="btn btn-sm btn-primary">Add to Cart</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Book 2 */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src="https://picsum.photos/300/400?random=2" className="card-img-top" alt="Book 2" />
                                <div className="card-body">
                                    <h5 className="card-title">The Midnight Library</h5>
                                    <p className="card-text text-muted">by Matt Haig</p>
                                    <p className="card-text">Explore infinite possibilities in this enchanting tale of second chances.</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-primary fw-bold">$18.99</span>
                                        <a href="#" className="btn btn-sm btn-primary">Add to Cart</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Book 3 */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <img src="https://picsum.photos/300/400?random=3" className="card-img-top" alt="Book 3" />
                                <div className="card-body">
                                    <h5 className="card-title">Educated</h5>
                                    <p className="card-text text-muted">by Tara Westover</p>
                                    <p className="card-text">A powerful memoir of a woman who educates herself against all odds.</p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="text-primary fw-bold">$17.99</span>
                                        <a href="#" className="btn btn-sm btn-primary">Add to Cart</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-5">
                <div className="container">
                    <h2 className="text-center mb-5">Why Choose Our BookStore?</h2>
                    <div className="row g-4">
                        <div className="col-md-4 text-center">
                            <div className="mb-3">
                                <i className="fa-solid fa-book-open fa-3x text-primary"></i>
                            </div>
                            <h5>Wide Collection</h5>
                            <p>Thousands of books across all genres and categories to choose from.</p>
                        </div>
                        <div className="col-md-4 text-center">
                            <div className="mb-3">
                                <i className="fa-solid fa-truck fa-3x text-success"></i>
                            </div>
                            <h5>Fast Delivery</h5>
                            <p>Quick and reliable shipping to your doorstep within 3-5 business days.</p>
                        </div>
                        <div className="col-md-4 text-center">
                            <div className="mb-3">
                                <i className="fa-solid fa-headset fa-3x text-info"></i>
                            </div>
                            <h5>24/7 Support</h5>
                            <p>Our dedicated customer service team is always ready to help you.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-5 bg-primary text-white text-center">
                <div className="container">
                    <h2 className="mb-3">Join Our Community</h2>
                    <p className="lead mb-4">Subscribe to get updates on new books, exclusive offers, and more!</p>
                    <input type="email" className="form-control form-control-lg mb-3" placeholder="Enter your email" style={{ maxWidth: '400px', margin: '0 auto' }} />
                    <button className="btn btn-light btn-lg">Subscribe Now</button>
                </div>
            </section>
        </div>
    )
}
