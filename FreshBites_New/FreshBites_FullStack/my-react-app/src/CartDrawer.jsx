import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, removeFromCart } from "./cartSlice";
import { useNavigate } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/solid";

export default function CartDrawer({ open, setOpen }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cartItems = useSelector(
        (state) => state.cart?.items || state.carts?.items || []
    );

    const subtotal = Array.isArray(cartItems)
        ? cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
        : 0;

    const handleCheckout = () => {
        setOpen(false);
        navigate("/paymentForm");
    };

    return (
        <>
            {/* Overlay */}
            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300
        ${open ? "opacity-100" : "opacity-0 invisible"}`}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 w-[360px] max-w-full h-full bg-white z-50
        transform transition-transform duration-300 ease-in-out shadow-2xl
        ${open ? "translate-x-0" : "translate-x-full"}
        flex flex-col`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b">
                    <h2 className="text-lg font-semibold">
                        Your Cart <span className="text-gray-500">({cartItems.length})</span>
                    </h2>

                    <button
                        onClick={() => setOpen(false)}
                        className="p-2 rounded-full bg-gray-100"
                    >
                        <XMarkIcon className="w-6 h-6 text-gray-700" />
                    </button>
                </div>

                {/* ITEMS – SCROLL AREA */}
                <div
                    className="flex-1 overflow-y-auto px-5 py-4 space-y-6
        scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100"
                >
                    {cartItems.length > 0 ? (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 items-start">
                                {/* IMAGE */}
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-11 h-11 rounded-full object-cover"
                                        />
                                    </div>
                                </div>

                                {/* INFO */}
                                <div className="flex-1">
                                    <h4 className="font-medium text-gray-800 leading-tight">
                                        {item.name}
                                    </h4>

                                    <p className="text-red-600 font-semibold mt-1">
                                        ₹{item.price}
                                    </p>

                                    {/* QTY */}
                                    <div className="inline-flex items-center bg-red-50 rounded-lg px-3 py-1.5 mt-3">
                                        <button
                                            onClick={() => dispatch(decrement(item.id))}
                                            className="w-8 h-8 flex items-center justify-center
                    text-red-600 text-lg font-bold"
                                        >
                                            −
                                        </button>

                                        <span className="mx-3 font-semibold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() => dispatch(increment(item.id))}
                                            className="w-8 h-8 flex items-center justify-center
                    text-red-600 text-lg font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* REMOVE */}
                                <button
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                    className="text-gray-400 hover:text-red-500 text-2xl leading-none"
                                >
                                    ×
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-400 mt-20">
                            Your cart is empty
                        </p>
                    )}
                </div>

                {/* FOOTER – FIXED */}
                <div className="bg-red-600 px-5 py-4">
                    <div className="flex justify-between items-center text-white text-lg font-semibold mb-4">
                        <span>Subtotal :</span>
                        <span>₹{subtotal}</span>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={cartItems.length === 0}
                        className="w-full bg-white text-red-600 py-3 rounded-xl
            font-bold tracking-wide
            hover:bg-gray-100 active:scale-[0.98]
            transition disabled:opacity-50"
                    >
                        Checkout
                    </button>
                </div>
            </div>
        </>
    );
}
