const getProducts = async () => {
    try {
        const res = await fetch(`/api/products/${params.id}`, {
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

export default getProducts;