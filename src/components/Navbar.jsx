import { useContext } from 'react'
import { Useprovider } from '../Provider'

function Navbar() {
    const { profile } = useContext(Useprovider)
    return (
        <div>
            {profile ? profile.user.name : ""}
        </div>
    )
}

export default Navbar