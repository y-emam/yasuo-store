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

        const data = await res.json();

        console.log(data);

        return data;
    } catch (error) {
        console.log(error);
    }
}