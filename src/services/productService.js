const API_URL = "https://dummyjson.com/products";

export const getProducts = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return data.products;
};

export const getProductById = async (id) => {
    const response = await fetch(
        `https://dummyjson.com/products/${id}`
    );

    if (!response.ok) {
        throw new Error("Product not found");
    }

    const data = await response.json();
    return data;
};