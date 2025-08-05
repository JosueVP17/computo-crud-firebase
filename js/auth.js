import { db } from "./firebase-config.js"
import { getDocs, query, collection, where } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js"

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm')

    if(loginForm) {
        loginForm.addEventListener('submit', async(e) => {
            const user = loginForm.user.value
            const password = loginForm.password.value
        
            try {
                const users = collection(db, 'users')
                const search = query(users, where('user', '==', user))
                const exist = await getDocs(search)

                if(exist.empty) {
                    alert('Usuario no encontrado')
                    return
                }

                let loggedIn = false
                users.forEach(user => {
                    const data = user.data()
                    if(data.user === user && data.password === password) {
                        const token = btoa(JSON.stringify({
                            usuario: data.usuario,
                            password: data.password
                        }))
                        sessionStorage.setItem('token', token)
                        loggedIn = true
                    }

                    if(loggedIn) {
                        window.location.href = 'home.html'
                    } else {
                        alert('Contraseña incorrecta')
                    }
                })
            } catch (error) {
                alert('Error al iniciar sesión.')
            }
        })
    }
})