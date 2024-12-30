const getProductImagesById = async (productId) => {
    try {
        const res = await fetch(`/api/products/product-images/${productId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
        return await res.json();
    } catch (err) {
        console.log(err);
    }
};

export default getProductImagesById;