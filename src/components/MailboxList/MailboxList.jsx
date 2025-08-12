import { Link } from "react-router";

const MailboxList = ({mailboxs}) => {
    return (
        <>
        <h2>MailBoxs</h2>
        <div className="mailbox-grid">
        {mailboxs.map((currentMailbox) => (
            <Link key={currentMailbox._id} to={`/mailboxes/${currentMailbox._id} `}>
            <div className="mail-box">Mailbox {currentMailbox._id}</div>
            </Link>
        ))}
        </div>
        </>
    )
}

export default MailboxList