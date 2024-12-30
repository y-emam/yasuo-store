export async function addProduct(product) {
    try {
        // Call the API to add the product
        const res = await fetch("/api/products", {
            method: "POST",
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

export async function uploadCoverImage(coverImage, productId) {
    try {
        const formData = new FormData();
        formData.append("coverImage", coverImage);
        formData.append("productId", productId);

        const res = await fetch("/api/products/cover-image", {
            method: "POST",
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

export async function uploadProductImages(productImages, productId) {
    try {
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
