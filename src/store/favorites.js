export const favorites = (set, get, api) => ({
    items: [],
    toggleItem: (product) => set((state) => {
        const found = state.favorites.items.find((item) => item.id === product.id)
        if (found) {
            state.favorites.items = state.favorites.items.filter((item) => 
                item.id !== product.id
            )
        } else {
            state.favorites.items.push(product)
        }
    }, false, "favorites/toggleItem")
})