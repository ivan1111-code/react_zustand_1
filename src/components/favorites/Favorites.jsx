import { useStore } from "../../store"
import styles from "./Favorites.module.css"
import { useNavigate } from "react-router"

export const Favorites = () => {
    const navigation = useNavigate()
    const favorites = useStore((state) => state.favorites.items)
    const toggleFavorites = useStore((state) => state.favorites.toggleItem)
    return (
        <div className={styles.favorites}>
            {favorites.length === 0 ? <div className={styles.emptyFavorites}>empty favorites</div> :
            <div className={styles.favoritesItems}>
                {favorites.map((item) => (
                    <div className={styles.favoritesItem}>
                        <div className={styles.description}>
                            <p>title: {item.title}</p>
                            <p>price: {item.price}</p>
                        </div>
                        <div className={styles.options}>
                            <div className={styles.more} onClick={() => navigation("/product/" + item.id)}> m </div>
                            <div className={styles.star} onClick={() => toggleFavorites(item)}> X </div>
                        </div>
                    </div>
                ))}
            </div>
            }
        </div>
    )
}