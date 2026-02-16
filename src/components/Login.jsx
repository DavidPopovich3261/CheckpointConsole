import { useContext } from 'react'
import { Useprovider } from '../Provider'

let username
let password
function Login() {
    const { profile, setProfile } = useContext(Useprovider)
    const login = async () => {
        let res = await fetch("http://localhost:5000/api/login", {
            method: "post",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                "user": {
                    "username": username,
                    "password": password
                }
            })
        })
        res = await res.json()
        setProfile(() => res)
        console.log(res);
    }
    return (
        <div>
            <input type="text" placeholder='username' onChange={(e) => username = e.target.value} />
            <input type="text" placeholder='password' onChange={(e) => password = e.target.value} />
            <button onClick={login}>login</button>
        </div>
    )
}

export default Login