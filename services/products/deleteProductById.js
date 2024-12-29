export default async function deleteProductById(product_id) {
    try {
        // delete cover image
        await fetch("/api/products/cover-image", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ product_id }),
        })


        // delete product Images
        await fetch("/api/products/product-images", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ product_id }),
        })

        // delete product
        await fetch("/api/products", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ product_id }),
        })
        return await res.json();
    } catch (err) {
        console.log(err);
    }
}
