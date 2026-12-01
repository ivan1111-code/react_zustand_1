import { drinks } from "./data/drinks"

const pause = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export const getData = async () => {
    await pause()
    return { products: drinks }  
}

export const getOne = async (id) => {
    await pause()
    for (let product of drinks) {
        if (product.id === id) {
            return { product: product }
        }
    }
    return { error: "" }
}