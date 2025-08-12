import { BrowserRouter as Router, Routes, Route } from "react-router";
import { useState } from 'react';

import NavBar from "./components/NavBar/NavBar";
import MailboxForm from "./components/MailboxForm/MailboxForm";
import MailboxList from "./components/MailboxList/MailboxList";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails";
import PageNotFound from "./components/404Page/404Page";

const App = () => {

  const [mailboxs, setMailboxs] = useState([])

  const addBox = (newBoxData) => {
    const newMailBox = {
      _id: mailboxs.length + 1,
      ...newBoxData
    }
     setMailboxs([...mailboxs,newMailBox])
  }

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path='/' element={<main><h1>Post Office</h1></main>} />
        <Route path='/mailboxes' element={<MailboxList mailboxs={mailboxs} />} />
        <Route path='/new-mailbox' element={<MailboxForm addBox={addBox} />} />
        <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxs={mailboxs} />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </Router>
  )
};

export default App;