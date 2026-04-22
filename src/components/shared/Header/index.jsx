import { Link } from "react-router-dom";

export default function Header() {
    return (
        <>
            <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">

                {/* Logo (diganti text biar aman di React) */}
                <div className="col-md-3 mb-2 mb-md-0">
                    <Link to="/" className="text-decoration-none fw-bold fs-4 d-flex align-items-center">
                        <i className="fa-solid fa-book fa-2x" style={{ color: '#74c0fc' }}></i>
                        <span className="ms-2 fs-4">bookstore</span>
                    </Link>
                </div>

                {/* Menu */}
                <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                    <li><Link to="/" className="nav-link px-2 ">Home</Link></li>
                    <li><Link to="/books" className="nav-link px-2">Books</Link></li>
                    <li><Link to="/team" className="nav-link px-2">Team</Link></li>
                    <li><Link to="/contact" className="nav-link px-2">Contact</Link></li>
                </ul>

                {/* Button */}
                <div className="col-md-3 text-end">
                    <Link to="/login">
                        <button type="button" className="btn btn-outline-primary me-2">
                            Login
                        </button>
                    </Link>
                    <Link to="/register">
                        <button type="button" className="btn btn-primary">
                            Register
                        </button>
                    </Link>

                </div>

            </header>
        </>
    )
}