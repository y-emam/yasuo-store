const getAllProducts = async () => {
    try {
        const res = await fetch("/api/products", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        })
        return await res.json();
    } catch (err) {
        console.log(err);
    }
};

export default getAllProducts;