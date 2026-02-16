import { useContext } from 'react'
import { Useprovider } from '../Provider'
function Theme() {
    const { theme, setTheme } = useContext(Useprovider)
    const toggle = () => {
        if (theme == "light") {
            setTheme("dark")
        } else {
            setTheme("light")
        }
    }
    return (
        <div>
            <button onClick={toggle}>Theme toggle
            </button>
        </div>
    )
}

export default Theme 