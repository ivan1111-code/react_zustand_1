import { useStore } from "../../store"
import { useNavigate } from "react-router"
import styles from "./Header.module.css"

export const Header = () => {
    const navigation = useNavigate()
    const user = useStore((state) => state.auth.user)
    const logout = useStore((state) => state.auth.logout)
    return (
        <div className={styles.header}>
            <div className={styles.container}>
                <div className={styles.userTrue}>
                    <h1>Hello, {user}!</h1>
                    <button onClick={() => {
                        logout()
                        navigation("/login")
                    }}>logout</button>
                </div>
                <div>

                </div>

            </div>
        </div>
    )
}