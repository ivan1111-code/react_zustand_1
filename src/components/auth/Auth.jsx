import { useState } from "react"
import { useStore } from "../../store"
import { useNavigate } from "react-router"
import styles from "./Auth.module.css"

export const Auth = () => {
    const navigation = useNavigate()
    const login = useStore((state) => state.auth.login)
    const [loginS, setLoginS] = useState("")
    const [passwordS, setPasswordS] = useState("")
    return (
        <div className={styles.background}>
            <div className={styles.auth}>
                <div className={styles.container}>
                    <h1>Auth</h1>
                    <input type="text" placeholder="login" onChange={(e) => setLoginS(e.target.value)}/>
                    <input type="text" placeholder="password" onChange={(e) => setPasswordS(e.target.value)}/>
                    <div className={styles.authBtns}>
                        <button onClick={() => {
                            if (loginS.length >= 5) {
                                login(loginS)
                                navigation("/")
                            } else {
                                alert("min 5 symbols")
                            }
                        }}>login</button>
                        <button>sign up</button>
                    </div>
                </div>
            </div>
        </div>
    )
}