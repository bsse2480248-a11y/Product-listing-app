
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="container text-center mt-5">

            <h1>Welcome to Product Store</h1>

            <p className="lead mt-3">
                Find your favorite products at the best prices.
            </p>

            <Link to="/products" className="btn btn-primary mt-3">
                View Products
            </Link>

        </div>
    );
}

export default Home;
