
import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <div className="card h-100 shadow-sm">

            <img
                src={product.thumbnail}
                className="card-img-top"
                alt={product.title}
                style={{ height: "200px", objectFit: "contain" }}
            />

            <div className="card-body">
                <h5 className="card-title">
                    {product.title}
                </h5>

                <p className="card-text">
                    Price: ${product.price}
                </p>

                <p className="card-text">
                    Rating: {product.rating}
                </p>

                <Link
                    to={`/products/${product.id}`}
                    className="btn btn-primary"
                >
                    View Details
                </Link>

            </div>
        </div>
    );
}

export default ProductCard;
