import { useState } from "react"
import { useNavigate } from "react-router"
import { useStore } from "../../store"
import styles from "./Menu.module.css"

export const Menu = () => {
    const navigation = useNavigate()
    const totalQty = useStore((state) => state.cart.items.reduce((acc, item) => acc += item.qty, 0))

    return (
        <div className={styles.menu}>
            <div className={styles.options}>
                <div 
                    className={styles.option} 
                    onClick={() => {navigation("/")}}>home</div>
                <div 
                    className={styles.option} 
                    onClick={() => {navigation("/cart")}}>
                    <div className={styles.cart}>
                        <div>cart</div>
                        {totalQty > 0 ? <div className={styles.cartTotalQty}>{totalQty}</div> : ""}
                    </div>
                </div>
                <div 
                    className={styles.option} 
                    onClick={() => {navigation("/favorites")}}>favorites</div>
            </div>
        </div>
    )
}