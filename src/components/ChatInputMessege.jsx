import { useState } from "react";

function ChatInputMessege({ onSend }) {
  const [inputValue, setInputValue] = useState("");
  const handleSend = () => {
    if (inputValue.trim() !== "") {
      onSend(inputValue); 
      setInputValue(""); 
    }
  };

  return (
    <div id="campo_mensagem" className="p-0 bg-white border-top">
      <div className="input-group p-2">
        <input
          type="text"
          className="form-control border border-secondary p-4"
          placeholder="Message"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          className="px-5 btn btn-outline-secondary"
          type="button"
          id="button-send"
          onClick={handleSend}
        >
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
}

export default ChatInputMessege;
