import { useState } from "react";
import Messege from "./Messege";
import ChatTopBar from "./ChatTopBar";
import ChatInputMessege from "./ChatInputMessege.jsx";

function Chat({ chatData }) {
  const [messages, setMessages] = useState([
    { text: "Текст сообщения", sender: "owner pickme", time: "10:00" },
    { text: "Текст сообщения", sender: "friend", time: "10:05" },
    { text: "Текст сообщения", sender: "friend", time: "10:06" },
    { text: "Текст сообщения", sender: "owner pickme", time: "10:47" },
  ]);

  const handleSendMessage = (text) => {
    const newMessage = {
      text,
      sender: "owner pickme", 
      time: new Date().toLocaleTimeString().slice(0, 5),
    };
    setMessages([...messages, newMessage]);
  };

  return (
    <div id="talk" className="col-md-9 border bg-white rounded-end px-0 mx-0">
      <ChatTopBar data={chatData} />
      <div id="chat-area" className="chat-area overflow-auto bg-white">
        {messages.map((msg, index) => (
          <Messege
            key={index}
            text={msg.text}
            sender={msg.sender}
            time={msg.time}
          />
        ))}
      </div>
      <ChatInputMessege onSend={handleSendMessage} />
    </div>
  );
}

export default Chat;
