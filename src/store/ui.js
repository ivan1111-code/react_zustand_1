export const ui = (set, get, api) => ({
    status: "idle",
    error: null,           
    setStatus: (status, error = null) => set((state) => {
        state.ui.status = status
        state.ui.error = error
    }),

    resetStatus: () => set((state) => {
        state.ui.status = "idle"
        state.ui.error = null
    }),
})