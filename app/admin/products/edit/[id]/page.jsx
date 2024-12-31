/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import "react-quill/dist/quill.snow.css";
import "../../quill-dark.css";
import { useEffect, useState } from "react";
import Image from "next/image";
import ReactQuill from "react-quill";
import getProductById from "@/services/products/getProductById";
import { updateProduct, updateCoverImage, updateProductImages } from "../../../../../services/products/updateProduct";
import getProductImagesById from "@/services/products/getProductImagesById";
import { useRouter } from "next/navigation";

function EditProduct({ params }) {
    const [product, setProduct] = useState(null);
    const [description, setDescription] = useState("");
    const [coverImage, setCoverImage] = useState(null);
    const [productImages, setProductImages] = useState([]);
    const productId = params.id;
    const router = useRouter();

    useEffect(() => {
        const updatePageContent = async () => {
            try {
                // Fetch the product by ID
                let product = await getProductById(productId);

                if (product === null) {
                    console.log("Product not found");
                    return;
                }
                product = product.data;

                setProduct(product);
                setDescription(product.description);

                document.getElementById("productName").value = product.name;
                document.getElementById("price").value = product.price;
                document.getElementById("quantity").value = product.quantity;

                // Fetch and set the cover image
                const coverImage = product.coverImage;
                const response = await fetch(`/assets/products/${coverImage}`); // Path to your image in the public folder
                const blob = await response.blob(); // Get the image as a Blob
                const file = new File([blob], coverImage, { type: 'image/jpeg' });
                setCoverImage(file);

                // Fetch and set the product images
                let productImages = await getProductImagesById(product.id);

                if (productImages.length == null) {
                    console.log("Product images not found");
                    return;
                }
                productImages = productImages.data;

                // Use Promise.all to fetch all product images concurrently
                const images = await Promise.all(
                    productImages.map(async (imageObj) => {
                        const image_name = imageObj.imageUrl;
                        const imageResponse = await fetch(`/assets/products/${image_name}`);
                        const imageBlob = await imageResponse.blob();
                        return new File([imageBlob], image_name, { type: 'image/jpeg' });
                    })
                );

                // Once all images are fetched, update state
                setProductImages(images);

            } catch (error) {
                console.error("Error updating page content:", error);
            }
        };

        updatePageContent();
    }, []);

    const handleCoverImageDrop = (e) => {
        e.preventDefault(); // Prevent the default behavior (browser's default handling of the drop)
        const files = e.dataTransfer.files; // Get the dropped files

        if (files.length > 0) {
            setCoverImage(files[0]);
        }
    };

    const handleProductImageDrop = (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;

        if (files.length > 0) {
            for (const file of files) {
                setProductImages((prevImages) => [...prevImages, file]);
            }
        }
    };

    const removeProductImage = (index) => {
        setProductImages((prevImages) => prevImages.filter((_, i) => i !== index));
    };

    const handleCoverImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCoverImage(file);
        }
    };

    const handleProductImageUpload = (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            for (const file of files) {
                setProductImages((prevImages) => [...prevImages, file]);
            }
        }
    };

    const handleDescriptionChange = (value) => {
        setDescription(value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Get the form data
            const productName = document.getElementById("productName").value;
            const price = document.getElementById("price").value;
            const quantity = document.getElementById("quantity").value;

            // add product
            const productRes = await updateProduct({
                productId: productId,
                name: productName,
                description: description,
                price: parseFloat(price),
                quantity: parseInt(quantity),
            });

            if (productRes) {

                const productId = productRes.data.id;

                // add cover image
                const res1 = await updateCoverImage(coverImage, productId);

                // add product images
                const res2 = await updateProductImages(productImages, productId);

                if (res1 && res2) {
                    router.push("/admin/products");
                } else {
                    alert("An error occurred while adding the product");
                }
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-gray-800 text-white rounded-md shadow-md">
            <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
            <form onSubmit={handleSubmit}>
                {/* Product Name */}
                <div className="mb-4">
                    <label
                        className="block text-sm font-medium mb-2"
                        htmlFor="productName"
                    >
                        Product Name
                    </label>
                    <input
                        type="text"
                        id="productName"
                        required
                        placeholder="Enter product name"
                        className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Description */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">
                        Product Description
                    </label>
                    <ReactQuill
                        theme="snow"
                        value={description}
                        onChange={handleDescriptionChange}
                        className="react-quill-dark"
                    />
                </div>

                {/* Price */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="price">
                        Price ($)
                    </label>
                    <input
                        type="number"
                        id="price"
                        required
                        step={0.01}
                        min={0.0}
                        placeholder="Enter product price"
                        className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Quantity */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="quantity">
                        Quantity
                    </label>
                    <input
                        type="number"
                        id="quantity"
                        required
                        placeholder="Enter product quantity"
                        className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Cover Image */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Cover Image</label>
                    <div
                        className="w-full h-48 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center text-gray-500"
                        onDrop={handleCoverImageDrop}
                        onDragOver={(e) => e.preventDefault()}
                        onClick={() => document.getElementById("coverImage").click()}
                    >
                        <input
                            type="file"
                            id="coverImage"
                            accept="image/*"
                            required={coverImage === null ? true : false}
                            onChange={handleCoverImageUpload}
                            className="hidden"
                        />
                        <p className="text-center">
                            Drag & drop an image or click to upload
                        </p>
                    </div>

                    {coverImage && (
                        <Image
                            src={URL.createObjectURL(coverImage)}
                            alt="Cover Preview"
                            width={500}
                            height={200}
                            className="mt-4 w-40 h-40 relative object-cover" // Ensures proper aspect ratio and no stretching
                        />
                    )}
                </div>

                {/* Product Images */}
                <div className="mb-4">
                    <label
                        className="mt-14 block text-sm font-medium mb-2"
                        htmlFor="productImage"
                    >
                        Product Images
                    </label>
                    <div
                        className="w-full h-48 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center text-gray-500"
                        onDrop={handleProductImageDrop}
                        onDragOver={(e) => e.preventDefault()}
                        onClick={() => document.getElementById("productImage").click()}
                    >
                        <input
                            type="file"
                            id="productImage"
                            accept="image/*"
                            multiple
                            onChange={handleProductImageUpload}
                            className="hidden"
                        />
                        <p className="text-center">
                            Drag & drop an image or click to upload
                        </p>
                    </div>

                    <div className="mt-4 flex gap-4 flex-wrap">
                        {productImages.map((image, index) => (
                            <div key={index} className="relative w-40 h-40">
                                <Image
                                    src={URL.createObjectURL(image)}
                                    alt={`Product Preview ${index + 1}`}
                                    width={128}
                                    height={128}
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeProductImage(index)}
                                    className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                                    title="Remove Image"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="mt-6">
                    <button
                        type="submit"
                        className="w-full bg-white hover:bg-gray-200 text-black py-2 px-4 rounded-md font-medium"
                    >
                        Update Product
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditProduct;