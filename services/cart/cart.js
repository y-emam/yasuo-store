export const addToCart = async () => {

}

export const removeFromCart = async () => {

}

export const getCartItems = async (customerId) => {
    try {
        const res = await fetch(`/api/cart/${customerId}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            }
        );

        if (!res.ok) {
            throw new Error("An error occurred while fetching the cart");
        }

        return await res.json();
    } catch (error) {
        console.log(error);
    }
}