import { useNavigate } from "react-router"
import { useStore } from "../../store"
import styles from "./Product.module.css"

export const Product = ({ product }) => {
    const navigation = useNavigate()

    const items = useStore((state) => state.cart.items)
    const addItem = useStore((state) => state.cart.addItem)
    const removeItem = useStore((state) => state.cart.removeItem)
    const favorites = useStore((state) => state.favorites.items)
    const toggleFavorites = useStore((state) => state.favorites.toggleItem)

    const cartItem = items.find((item) => item.id === product.id)
    const qty = cartItem?.qty ?? 0
    const isFavorites = favorites.find((item) => item.id === product.id)

    return (
        <div className={styles.product}>
            <div className={styles.description}>
                <div className={styles.title}>title: {product.title}</div>
                <div className={styles.price}>price: {product.price}</div>
            </div>
            <button onClick={() => navigation("/product/" + product.id)} className={styles.viewBtn}>view</button>
            <button style={{background: isFavorites ? "yellow" : ""}} onClick={() => toggleFavorites(product)} className={styles.favorites}>favorites</button>
            <div className={styles.addTotalRemove}>
                <button onClick={() => removeItem(product.id)} className={styles.removeBtn}> - </button>
                <div className={styles.qtySection}>{qty}</div>
                <button onClick={() => addItem(product)} className={styles.addBtn}> + </button>
            </div>
        </div>
    )
}