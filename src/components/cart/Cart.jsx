import { useState } from "react"
import { useStore } from "../../store/index"
import { Header } from "../header/Header"
import styles from "./Cart.module.css"

export const Cart = () => {
    const items = useStore((state) => state.cart.items)
    const removeItem = useStore((state) => state.cart.removeItem)
    const additem = useStore((state) => state.cart.addItem)
    const finalTotal = useStore((state) => state.cart.getFinalTotal())

    const status = useStore((state) => state.ui.status)
    const submitOrder = useStore((state) => state.cart.submitOrder)

    const [orderStatus, setOrderStatus] = useState(true)

    return (
        <div className={styles.cart}>
            <Header />
            {items.length === 0 ? <div className={styles.emptyCart}>empty cart</div> : 
            <div className={styles.container}>
                <h1>Cart - {finalTotal}$</h1>
                <div className={styles.processOrder}>
                    <button 
                        className={styles.order}
                        onClick={async() => {
                            setOrderStatus(false)
                            await submitOrder()
                            setOrderStatus(true)
                        }}
                        >{orderStatus === true ? "submit order" : status}
                    </button>
                </div>
                <div className={styles.cartItems}>
                    {items.map((item) => (
                        <div key={item.id} className={styles.cartItem}>
                            <div className={styles.description}>
                                <p className={styles.title}>product: {item.title}</p>
                                <p className={styles.price}>price: {item.price}</p>
                                <p>quantity: {item.qty}</p>
                            </div>
                            <div className={styles.addRemoveBtns}>
                                <button onClick={() => removeItem(item.id)} className={styles.removeBtn}> X </button>
                                <button onClick={() => additem(item)} className={styles.addBtn}> + </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            }
        </div>
    )
}