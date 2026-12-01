import { useState } from "react"
import { Product } from "../product/Product"
import styles from "./Catalog.module.css"
import { useLoaderData } from "react-router"
import { getData } from "../../api"

export const loader = async () => {
    const { products } = await getData()
    return products
}

const filters = {
    "lowerPrice": (a, b) => a.price - b.price,
    "upperPrice": (a, b) => b.price - a.price
}

const changeFilter = (current, change, setter) => {
    if (current !== change) {
        setter(change)
    }
}

export const Catalog = () => {
    const [filter, setFilter] = useState("upperPrice")
    const products = useLoaderData()
    const sortedProducts = [...products].sort(filters[filter])
    return (
        <div className={styles.catalog}>
            <h1 className={styles.catalogHead}>Catalog</h1>
            <div className={styles.filters}>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "lowerPrice", setFilter)}>price lower</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "upperPrice", setFilter)}>price upper</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "lowerPrice", setFilter)}>price lower</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "upperPrice", setFilter)}>price upper</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "lowerPrice", setFilter)}>price lower</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "upperPrice", setFilter)}>price upper</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "lowerPrice", setFilter)}>price lower</div>
                <div className={styles.filterOption} onClick={() => changeFilter(filter, "upperPrice", setFilter)}>price upper</div>
            </div>
            <div className={styles.products}>
                {sortedProducts.map((item) => (
                    <Product product={item}/>
                ))}
            </div>
        </div>
    )
}