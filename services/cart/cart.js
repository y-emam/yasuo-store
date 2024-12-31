export const getCartItems = async (customerId) => {
    try {
        const res = await fetch(`/api/cart/${customerId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!res.ok) {
            throw new Error("An error occurred while fetching the cart");
        }

        return await res.json();
    } catch (error) {
        console.log(error);
    }
}

export const addCartItem = async (cartItem) => {
    try {
        // check if item is in db
        let cartItems = await getCartItems(cartItem.customerId);

        // check if item is already in cart
        if (cartItems) {
            cartItems = cartItems.data;

            const item = cartItems.find(item => item.productId === cartItem.productId);

            if (item) {
                // update quantity
                cartItem.quantity += item.quantity;
                return await updateCartItem(cartItem);
            }
        }
        // if item is in db, update quantity
        const res = await fetch(`/api/cart/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(cartItem),
        });

        if (!res.ok) {
            throw new Error("An error occurred while fetching the cart");
        }

        return await res.json();
    } catch (error) {
        console.log(error);
    }
}

export const updateCartItem = async (cartItem) => {
    try {
        const res = await fetch(`/api/cart/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(cartItem),
        });

        if (!res.ok) {
            throw new Error("An error occurred while fetching the cart");
        }

        return await res.json();
    } catch (error) {
        console.log(error);
    }
}

export const removeFromCart = async (customerId, productId) => {
    try {
        const res = await fetch(`/api/cart/`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ customerId, productId }),
        });

        if (!res.ok) {
            throw new Error("An error occurred while fetching the cart");
        }

        return await res.json();
    } catch (error) {
        console.log(error);
    }
}