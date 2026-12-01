import { create } from "zustand"
import { persist, devtools, subscribeWithSelector } from "zustand/middleware"
import { immer } from "zustand/middleware/immer"

import { cart } from "./cart"
import { auth } from "./auth"
import { favorites } from "./favorites"
import { ui } from "./ui"

export const useStore = create(
    devtools(
        persist(
            subscribeWithSelector(
                immer(
                    (...a) => ({
                        cart: { ...cart(...a)},
                        auth: { ...auth(...a)},
                        favorites: { ...favorites(...a)},
                        ui: { ...ui(...a) }
                    })
                )       
            ), 
            { 
                name: "coffee-shop",
                version: 1,
                partialize: (state) => ({
                    cart: {
                        items: state.cart.items
                    },
                    auth: {
                        user: state.auth.user,
                    },
                    favorites: {
                        items: state.favorites.items,
                    },
                }),
                merge: (persisted, current) => ({
                    ...current,
                    cart: { ...current.cart, ...persisted?.cart },
                    auth: { ...current.auth, ...persisted?.auth },
                    favorites: { ...current.favorites, ...persisted?.favorites },
                }),
            }
        )
    )
)