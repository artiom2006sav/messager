import { chats } from "../storage/chats_data.jsx";

function ChatButton({ chatOwner, chatMemberLogin }) {
  let chatData = null;
  for (const user in chats) {
    if (user == chatOwner.login) {
      Object.entries(chats[user]).map(([friend, data]) => {
        if (friend == chatMemberLogin) {
          console.log(data)
          chatData = data;
        }
      });
    }
  }
  return (
    <>
      <div className="row">
        <div className="col-3">
          <img
            src={chatData.friendAvatar}
            className="img-fluid rounded-circle border mt-1"
          />
        </div>
        <div className="col-7">
          <p className="fw-bolder p-0 m-0">{chatData.friendName}</p>
          <p className="text-truncate">{chatData.lastMessege.text}</p>
        </div>
        <div className="col-2 p-1">
          <small>{chatData.lastMessege.time}</small>
        </div>
      </div>
    </>
  );
}

export default ChatButton;
