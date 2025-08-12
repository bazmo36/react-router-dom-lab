import { useParams } from "react-router";


const MailboxDetails = ({mailboxs}) => {
 const { mailboxId } = useParams();

const selectedBox = mailboxs.find(
  (mailbox) => mailbox._id === Number(mailboxId)
);

console.log(selectedBox)

if (!selectedBox){
     return <h2>Mailbox Not Found!</h2>
}

    return (
        <div>
        <h1>Mailbox Details</h1>
        <p><strong> Box Number:</strong> {selectedBox._id}</p>
        <p><strong>Box Owner:</strong> {selectedBox.boxOwner}</p>
        <p><strong>Box Size:</strong> {selectedBox.boxSiza}</p>
        </div>
    )
}

export default MailboxDetails