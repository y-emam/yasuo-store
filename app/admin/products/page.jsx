"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import getAllProducts from "@/services/products/getAllProducts";
import deleteProductById from "@/services/products/deleteProductById";

function Products() {
    const [products, setProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const updateProducts = async () => {
            try {
                const res = await getAllProducts();

                setAllProducts(res.data);
                setProducts(res.data);

                setLoading(false);
            } catch (error) {
                console.log("Failed to fetch products");
            }
        };

        updateProducts();
    }, []);

    const handleSearchChange = (e) => {
        const searchQuery = e.target.value;

        if (e.target.value === "")
            setProducts(allProducts);
        else {
            setProducts(allProducts.filter((product) =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase())
            ));
        }

        setSearchQuery(searchQuery);
    };


    const handleDelete = (productId) => {
        setProductToDelete(productId);
        setShowModal(true);
    };

    const confirmDelete = async () => {
        try {
            const res = await deleteProductById(productToDelete);

            if (!res.success) {
                console.log("Failed to delete product");
                return;
            }

            setProducts(products.filter((product) => product.id !== productToDelete));
            setShowModal(false);
        } catch (error) {
            console.log("Failed to delete product");
        }
    };
    return (
        <div className="container mx-auto text-white">
            <h1 className="text-2xl font-bold mb-4">Product Management</h1>

            <div className="flex justify-between items-center mb-4">
                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Search by product name"
                        className="p-2 rounded bg-gray-800 text-white w-full max-w-md"
                        value={searchQuery}
                        onChange={handleSearchChange}
                    />
                </div>
                <Link href="/admin/products/add">
                    <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700">
                        Add New Product
                    </button>
                </Link>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full table-auto border-separate border-spacing-0">
                    <thead>
                        <tr className="text-left">
                            <th className="px-4 py-2 border-b border-gray-600">Product Image</th>
                            <th className="px-4 py-2 border-b border-gray-600">Name</th>
                            <th className="px-4 py-2 border-b border-gray-600">Price</th>
                            <th className="px-4 py-2 border-b border-gray-600">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td className="px-4 py-2 border-b border-gray-600">
                                    <Image
                                        src={`/assets/products/${product.cover_image}`}
                                        alt={product.cover_image.split(".")[0]}
                                        width={100}
                                        height={100}
                                        className="w-24 h-32"
                                    />
                                </td>
                                <td className="px-4 py-2 border-b border-gray-600">{product.name}</td>
                                <td className="px-4 py-2 border-b border-gray-600">${product.price}</td>
                                <td className="px-4 py-2 border-b border-gray-600 flex gap-2 items-center h-36">
                                    <Link
                                        href={`/admin/products/edit/${product.id}`}
                                        className="bg-gray-800 text-white w-10 h-10 flex items-center justify-center rounded hover:bg-blue-600"
                                        title="Edit"
                                    >
                                        <i className="fas fa-pencil"></i>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="bg-gray-800 text-white w-10 h-10 flex items-center justify-center rounded hover:bg-red-600"
                                        title="Delete"
                                    >
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Delete Confirmation Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
                    <div className="bg-gray-900 p-6 rounded shadow-lg">
                        <h3 className="text-lg font-semibold">
                            Are you sure you want to delete this product?
                        </h3>
                        <div className="mt-4">
                            <button
                                onClick={() => setShowModal(false)}
                                className="mr-2 bg-gray-500 text-white px-4 py-2 rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="bg-red-500 text-white px-4 py-2 rounded"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Products;
