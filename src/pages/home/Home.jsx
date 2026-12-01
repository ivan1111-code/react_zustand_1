import { Outlet, redirect } from "react-router"

import { useStore } from "../../store"

import { Header } from "../../components/header/Header"
import { Catalog } from "../../components/catalog/Catalog"
import { Footer } from "../../components/footer/Footer"
import { Menu } from "../../components/menu/Menu"

import styles from "./Home.module.css"

export const loader = async () => {
    const user =  useStore.getState().auth.user
    if (!user) {
        throw redirect("/login")
    }
}

export const Home = () => {
    return (
        <div className={styles.home}>
            <div className={styles.left}>
                <Header />
                <main className={styles.main}>
                    <Outlet />
                </main>
                <Footer />
            </div>
            <Menu />
        </div>
    )
}