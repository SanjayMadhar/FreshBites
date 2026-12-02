import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem("cartItem")) || []
};

const cartSlice = createSlice({
    name: "carts",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            // Ensure items is always an array
            if (!Array.isArray(state.items)) {
                state.items = [];
            }
            const item = action.payload;
            const existing = state.items.find((i) => i.id === item.id);

            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...item, quantity: 1 });
            }

            localStorage.setItem("cartItem", JSON.stringify(state.items));
        },


        removeFromCart: (state, action) => {
            state.items = state.items.filter(i => i.id !== action.payload);
            localStorage.setItem("cartItem", JSON.stringify(state.items));
        },
        increment(state, action) {
            let abc = state.items.find((i) => i.id == action.payload)
            if (abc) {
                abc.quantity += 1

            }
            localStorage.setItem("cartItem", JSON.stringify(state))
        },
        decrement(state, action) {
            let abc = state.items.find((i) => i.id == action.payload)
            if (abc) {
                if (abc.quantity > 1) {
                    abc.quantity -= 1

                }
                else {
                    state.filter((i) => i.id !== action.payload)
                }
            }
            localStorage.setItem("cartItem", JSON.stringify(state))
        },


        clearCart: (state) => {
            state.items = [];
            localStorage.removeItem("cartItem");
        }
    }
});

export const { addToCart, removeFromCart, clearCart, increment, decrement } = cartSlice.actions;
export default cartSlice.reducer;
