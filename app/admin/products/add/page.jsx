'use client';

import 'react-quill/dist/quill.snow.css';
import ReactQuill from 'react-quill';
import { useState } from 'react';
import './quill-dark.css';

function AddProduct() {
    const [description, setDescription] = useState('');
    const [darkTheme, setDarkTheme] = useState(false);

    const handleDescriptionChange = (value) => {
        setDescription(value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({
            description,
            // Include other form fields here
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-6 bg-gray-800 text-white rounded-md shadow-md">
            <h1 className="text-2xl font-bold mb-6">Add Product</h1>
            <form>
                {/* Product Name */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="productName">
                        Product Name
                    </label>
                    <input
                        type="text"
                        id="productName"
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
                        className={darkTheme ? 'react-quill-dark' : 'react-quill-light'}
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
                        placeholder="Enter product quantity"
                        className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Cover Image */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="coverImage">
                        Cover Image
                    </label>
                    <input
                        type="file"
                        id="coverImage"
                        accept="image/*"
                        className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Product Images */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2" htmlFor="productImages">
                        Product Images
                    </label>
                    <input
                        type="file"
                        id="productImages"
                        accept="image/*"
                        multiple
                        className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Submit Button */}
                <div className="mt-6">
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium"
                    >
                        Add Product
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddProduct;