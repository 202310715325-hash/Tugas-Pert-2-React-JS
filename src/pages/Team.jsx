export default function Team() {
    const teamMembers = [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'CEO & Founder',
            image: 'https://i.pravatar.cc/300?img=1',
            bio: 'Passionate about books and connecting readers worldwide.'
        },
        {
            id: 2,
            name: 'Michael Chen',
            role: 'Head of Operations',
            image: 'https://i.pravatar.cc/300?img=2',
            bio: 'Ensuring smooth operations and customer satisfaction.'
        },
        {
            id: 3,
            name: 'Emily Rodriguez',
            role: 'Head of Marketing',
            image: 'https://i.pravatar.cc/300?img=3',
            bio: 'Creating engaging campaigns to reach book lovers.'
        },
        {
            id: 4,
            name: 'David Kim',
            role: 'Lead Developer',
            image: 'https://i.pravatar.cc/300?img=4',
            bio: 'Building amazing digital experiences for our customers.'
        },
        {
            id: 5,
            name: 'Lisa Anderson',
            role: 'Customer Success Manager',
            image: 'https://i.pravatar.cc/300?img=5',
            bio: 'Dedicated to making sure every customer is happy.'
        },
        {
            id: 6,
            name: 'James Wilson',
            role: 'Content Curator',
            image: 'https://i.pravatar.cc/300?img=6',
            bio: 'Handpicking the best books for our collection.'
        }
    ];

    return (
        <div>
            {/* Header */}
            <section className="py-5 bg-light text-center">
                <div className="container">
                    <h1 className="display-4 fw-bold">Meet Our Team</h1>
                    <p className="lead text-body-secondary">Passionate professionals dedicated to bringing you the best reading experience</p>
                </div>
            </section>

            {/* Team Grid */}
            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        {teamMembers.map((member) => (
                            <div key={member.id} className="col-md-4">
                                <div className="card h-100 shadow-sm text-center">
                                    <img src={member.image} className="card-img-top rounded-circle mx-auto mt-4" alt={member.name} style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold">{member.name}</h5>
                                        <p className="text-primary fw-bold mb-2">{member.role}</p>
                                        <p className="card-text">{member.bio}</p>
                                        <div className="d-flex justify-content-center gap-2">
                                            <a href="#" className="btn btn-sm btn-outline-primary">
                                                <i className="fa-brands fa-linkedin"></i>
                                            </a>
                                            <a href="#" className="btn btn-sm btn-outline-primary">
                                                <i className="fa-brands fa-twitter"></i>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-5 bg-primary text-white">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <h2 className="fw-bold mb-4">Our Mission</h2>
                            <p className="lead mb-3">We believe that books have the power to transform lives, inspire minds, and connect communities across the globe.</p>
                            <p>Our mission is to make quality literature accessible to everyone, regardless of background or location. We're committed to supporting authors, promoting literacy, and fostering a love of reading in the digital age.</p>
                        </div>
                        <div className="col-md-6">
                            <h2 className="fw-bold mb-4">Our Values</h2>
                            <ul className="list-unstyled">
                                <li className="mb-3">
                                    <i className="fa-solid fa-check text-success me-2"></i>
                                    <strong>Integrity:</strong> Honest and transparent in all dealings
                                </li>
                                <li className="mb-3">
                                    <i className="fa-solid fa-check text-success me-2"></i>
                                    <strong>Diversity:</strong> Celebrating all perspectives and voices
                                </li>
                                <li className="mb-3">
                                    <i className="fa-solid fa-check text-success me-2"></i>
                                    <strong>Excellence:</strong> Striving for quality in everything we do
                                </li>
                                <li className="mb-3">
                                    <i className="fa-solid fa-check text-success me-2"></i>
                                    <strong>Community:</strong> Building lasting relationships with our customers
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
