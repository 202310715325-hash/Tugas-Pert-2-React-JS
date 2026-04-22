export default function Contact() {
    return (
        <div>
            {/* Header */}
            <section className="py-5 bg-light text-center">
                <div className="container">
                    <h1 className="display-4 fw-bold">Get In Touch</h1>
                    <p className="lead text-body-secondary">We'd love to hear from you. Drop us a message anytime!</p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-5">
                        {/* Contact Info */}
                        <div className="col-md-4">
                            <h3 className="fw-bold mb-4">Contact Information</h3>

                            <div className="mb-4">
                                <div className="d-flex align-items-start">
                                    <i className="fa-solid fa-map-marker-alt text-primary me-3 mt-1 fs-5"></i>
                                    <div>
                                        <h6 className="fw-bold">Address</h6>
                                        <p className="text-body-secondary">123 Book Lane<br />Reading City, RC 12345<br />United States</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="d-flex align-items-start">
                                    <i className="fa-solid fa-phone text-primary me-3 mt-1 fs-5"></i>
                                    <div>
                                        <h6 className="fw-bold">Phone</h6>
                                        <p className="text-body-secondary">+1 (555) 123-4567<br />Mon - Fri: 9AM - 6PM EST</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="d-flex align-items-start">
                                    <i className="fa-solid fa-envelope text-primary me-3 mt-1 fs-5"></i>
                                    <div>
                                        <h6 className="fw-bold">Email</h6>
                                        <p className="text-body-secondary">support@bookstore.com<br />info@bookstore.com</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <h6 className="fw-bold mb-3">Follow Us</h6>
                            <div className="d-flex gap-2">
                                <a href="#" className="btn btn-outline-primary btn-sm">
                                    <i className="fa-brands fa-facebook"></i>
                                </a>
                                <a href="#" className="btn btn-outline-primary btn-sm">
                                    <i className="fa-brands fa-twitter"></i>
                                </a>
                                <a href="#" className="btn btn-outline-primary btn-sm">
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                                <a href="#" className="btn btn-outline-primary btn-sm">
                                    <i className="fa-brands fa-linkedin"></i>
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="col-md-8">
                            <form className="bg-light p-5 rounded">
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label fw-bold">Full Name</label>
                                    <input type="text" className="form-control form-control-lg" id="name" placeholder="Your name" required />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label fw-bold">Email Address</label>
                                    <input type="email" className="form-control form-control-lg" id="email" placeholder="your@email.com" required />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="phone" className="form-label fw-bold">Phone Number</label>
                                    <input type="tel" className="form-control form-control-lg" id="phone" placeholder="+1 (555) 123-4567" />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="subject" className="form-label fw-bold">Subject</label>
                                    <select className="form-select form-select-lg" id="subject" required>
                                        <option value="">Select a subject...</option>
                                        <option value="general">General Inquiry</option>
                                        <option value="orders">Order Related</option>
                                        <option value="returns">Returns & Refunds</option>
                                        <option value="feedback">Feedback</option>
                                        <option value="partnership">Partnership</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="message" className="form-label fw-bold">Message</label>
                                    <textarea className="form-control" id="message" rows="6" placeholder="Tell us what you think..." required></textarea>
                                </div>

                                <div className="form-check mb-4">
                                    <input type="checkbox" className="form-check-input" id="terms" required />
                                    <label className="form-check-label" htmlFor="terms">
                                        I agree to be contacted about my inquiry
                                    </label>
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg w-100">
                                    <i className="fa-solid fa-paper-plane me-2"></i>
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <h2 className="text-center fw-bold mb-5">Frequently Asked Questions</h2>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="accordion" id="faqAccordion">
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                                            What is your return policy?
                                        </button>
                                    </h2>
                                    <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body">
                                            We offer 30-day returns on all unused books in original condition. Contact our support team to initiate a return.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                                            How long does shipping take?
                                        </button>
                                    </h2>
                                    <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                        <div className="accordion-body">
                                            Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business days delivery.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="accordion" id="faqAccordion2">
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                                            Do you ship internationally?
                                        </button>
                                    </h2>
                                    <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion2">
                                        <div className="accordion-body">
                                            Yes! We ship to over 50 countries worldwide. International shipping rates and delivery times vary by location.
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item">
                                    <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                                            How do I track my order?
                                        </button>
                                    </h2>
                                    <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion2">
                                        <div className="accordion-body">
                                            Once your order ships, you'll receive a tracking number via email that you can use to track your package in real-time.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
