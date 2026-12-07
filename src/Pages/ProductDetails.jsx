
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id]);

    if (loading) {
        return <h3 className="text-center mt-5">Loading...</h3>;
    }

    if (error) {
        return <h3 className="text-danger text-center">{error}</h3>;
    }

    if (!product) {
        return <h3>Product not found</h3>;
    }

    return (
        <div className="container mt-5">

            <div className="row">

                <div className="col-md-5">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="img-fluid"
                    />
                </div>

                <div className="col-md-7">

                    <h2>{product.title}</h2>

                    <p>{product.description}</p>

                    <h4>Price: ${product.price}</h4>

                    <p>Rating: {product.rating} ⭐</p>

                    <p>Brand: {product.brand}</p>

                    <p>Category: {product.category}</p>

                    <p>Stock: {product.stock}</p>

                    <p>Discount: {product.discountPercentage}%</p>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;
