export default async function deleteProductById(productId) {
    try {
        // delete cover image
        await fetch("/api/products/cover-image", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ productId }),
        })


        // delete product Images
        await fetch("/api/products/product-images", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ productId }),
        })

        // delete product
        await fetch("/api/products", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ productId }),
        })
        return await res.json();
    } catch (err) {
        console.log(err);
    }
}
