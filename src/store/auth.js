export const auth = (set, get, api) => ({
    user: null,
    login: (name) => set((state) => {
        state.auth.user = name
    }, false, "auth/login"),
    logout: () => set((state) => {
        state.auth.user = null
    }, false, "auth/logout")
})