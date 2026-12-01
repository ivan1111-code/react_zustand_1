import { useLoaderData } from "react-router"
import { getOne } from "../../api"
import { Product } from "../product/Product"
import { useStore } from "../../store"
import styles from "./ProductPage.module.css"

export const loader = async ({ params }) => {
    const id = Number(params.id)
    const res = await getOne(id)
    if (res.error && !res?.product) {
        throw new Response("Not found!", { status: 404, statusText: res.error })
    }
    return res.product
}

export const ProductPage = () => {
    const product = useLoaderData()
    const setQty = useStore((state) => state.cart.setQty)
    const qty = useStore((state) => state.cart.items.find((item) => item.id === product.id))?.qty ?? 0
    return (
        <div className={styles.productPage}>
            <div className={styles.container}>
                <p className={styles.mainTitle}>{product.title}</p>
                <div className={styles.productSection}>
                    <div className={styles.product}>
                        <Product product={product} />
                    </div>
                    <div className={styles.description}>
                        <p>title: {product.title}</p>
                        <p>price: {product.price}</p>
                        <p>quantity: {qty}</p>
                    </div>
                    <div>
                        <p>set quantity</p>
                        <select name="" id="" onChange={(e) => {
                            const num = Number(e.target.value)
                            setQty(product, num)
                        }}>
                            {Array.from({length: 10}, (_, i) => i + 1).map((item) => (
                                <option value={item}>{item}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    )
}