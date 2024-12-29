const getProductById = async (productId) => {
    try {
        const res = await fetch(`/api/products/${productId}`, {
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

export default getProductById;