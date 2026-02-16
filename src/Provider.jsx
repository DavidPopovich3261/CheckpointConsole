import { createContext, useState } from 'react'
const Useprovider = createContext()

function Provider({ children }) {
    const [profile, setProfile] = useState()
    const [theme, setTheme] = useState("light")

    return (
        <div className={theme == "light" ? "light" : "dark"}>
            <Useprovider value={{ profile, setProfile, theme, setTheme }}>
                {children}
            </Useprovider>
        </div>
    )
}

export { Provider, Useprovider }