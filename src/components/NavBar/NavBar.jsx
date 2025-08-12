import { Link } from "react-router";

const NavBar = () => {
    return (
        <nav>
        <Link className="navbar" to='/'>Home</Link>
        <Link className="navbar" to='/mailboxes'>Mailboxes</Link>
        <Link className="navbar" to='/new-mailbox'>New Mailbox</Link>
        </nav>
    )
}

export default NavBar