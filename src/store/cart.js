export const cart = (set, get, api) => ({
    items: [],
    addItem: (product) => set((state) => {
        const found = state.cart.items.find((item) => item.id === product.id);
        if (found) {
            state.cart.items = state.cart.items.map((item) =>
                item.id === product.id ? { ...item, qty: item.qty + 1 } : item
            )
        } else {
            state.cart.items = [...state.cart.items, { ...product, qty: 1 }]
            console.log("quantity changed")
        }
    }, false, "cart/addItem"),
    removeItem: (id) => set((state) => {
        const product = state.cart.items.find((item) => item.id === id)
        if (product) {
            if (product.qty > 1) {
                state.cart.items = state.cart.items.map((item) =>
                    item.id === product.id ? { ...item, qty: item.qty - 1 } : item
                )
            } else {
                state.cart.items = state.cart.items.filter((item) => item.id !== product.id)
                console.log("quantity changed")
            }
        }
    }, false, "cart/removeItem"),
    setQty: (product, qty) => set((state) => {
        const found = state.cart.items.find((item) => item.id === product.id)
        if (found) {
            state.cart.items = state.cart.items.map((item) => 
                item.id === product.id ? { ...item, qty: qty } : item
            )
        } else {
            state.cart.items = [...state.cart.items, { ...product, qty: qty }]
        }
    }),
    clear: () => set((state) => { state.cart.items = [] }, false, "cart/clear"),
    getTotalItemsQty: () => get().cart.items.reduce((acc, item) => acc + item.qty, 0),
    getFinalTotal: () => {
        const { items } = get().cart
        const { user } = get().auth
        const total = items.reduce((acc, item) => acc + item.price * item.qty, 0)
        return user ? (total / 100) * 90 : total
    },
    submitOrder: async () => {
        if (get().ui.status === "loading") return
        if (get().cart.items.length === 0) return

        const pause = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

        set((state) => {
            state.ui.status = "loading"
            state.ui.error = null
        })

        try {

            await pause()

            const initialCart = api.getInitialState().cart
            set((state) => {
                state.cart = initialCart
                state.ui.status = "success"
                state.ui.error = null
            })
        } catch (err) {
            set((state) => {
                state.ui.status = "error"
                state.ui.error = err.message ?? "Order failed"
            })
        }
    },
})

