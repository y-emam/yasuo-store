export async function updateProduct(product) {
    try {
        // Call the API to add the product
        const res = await fetch("/api/products", {
            method: "PUT",
            body: JSON.stringify(product),
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            throw new Error("An error occurred while adding the product");
        }

        return await res.json();
    } catch (error) {
        console.error(error);
    }
}

export async function updateCoverImage(coverImage, productId) {
    try {
        const formData = new FormData();
        formData.append("coverImage", coverImage);
        formData.append("productId", productId);

        const res = await fetch("/api/products/cover-image", {
            method: "PUT",
            body: formData,
        });

        if (!res.ok) {
            throw new Error("An error occurred while uploading the cover image");
        }

        return await res.json();
    } catch (error) {
        console.error(error);
    }
}

export async function updateProductImages(productImages, productId) {
    try {
        // delete old product images
        const res = await fetch(`/api/products/product-images/`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ productId }),
        });

        if (!res.ok) {
            throw new Error("An error occurred while deleting the product images");
        }

        // Call the API to add the product images
        for (let i = 0; i < productImages.length; i++) {
            const formData = new FormData();

            formData.append("productId", productId);
            formData.append("productImages", productImages[i]);
            formData.append("ind", i);

            const res = await fetch("/api/products/product-images", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) {
                throw new Error("An error occurred while uploading the product images");
            }
        }

        return true;
    } catch (error) {
        console.error(error);
    }
}
