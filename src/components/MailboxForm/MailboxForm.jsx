import { useState } from "react"
import { useNavigate } from "react-router"

const MailboxForm = ({ addBox }) => {
    const navigate = useNavigate()
    const [boxOwner, setBoxOwner] = useState('')
    const [boxSiza, setBoxSiza] = useState('Small')


    const handleSubmit = (event) => {
        event.preventDefault();
        addBox({ boxOwner, boxSiza });
        navigate('/mailboxes')
    }

    return (
        <form onSubmit={handleSubmit} >
            <label htmlFor="boxOwner">boxOwner's Name:</label>
            <input
                value={boxOwner}
                id="boxOwner"
                name="boxOwner"
                type="text"
                onChange={(event) => setBoxOwner(event.target.value)} />

            <label htmlFor="boxSize">Box Size:  </label>

            <select
                name="boxSize"
                id="boxSize"
                value={boxSiza}
                onChange={(event) => setBoxSiza(event.target.value)}
            >
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
            </select>
            <button type="submit">Create Mailbox</button>
        </form>
    )

}

export default MailboxForm