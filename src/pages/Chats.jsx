import ChatButton from "../components/ChatButton.jsx";
import Profile from "../components/Profile.jsx";
import { users } from "../storage/data.jsx";
import { chats } from "../storage/chats_data.jsx";
import { useState } from "react";
import Chat from "../components/Chat.jsx";

function Chats({ user }) {
  const [activeChat, setActiveChat] = useState("");
  function changeActiveChat(event) {
    setActiveChat(event.target.id);
  }
  // console.log(chats[user.login]);
  return (
    <>
      <div className="container-fluid">
        <div id="chat" className="row shadow">
          <div id="menu" className="col-md-3 border bg-white rounded-start">
            <Profile user={user} />
            <div id="conversas" className="row d-flex align-items-stretch">
              <div className="col-12 m-0 p-0 overflow-auto">
                <ul id="lista-conversas" className="list-group">
                  {Object.entries(chats[user.login]).map(([friend, data]) => {
                    return (
                      <li
                        className="list-group-item p-3 selected"
                        id={friend}
                        onClick={changeActiveChat}
                      >
                        <ChatButton chatOwner={user} chatMemberLogin={friend} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
          {activeChat && <Chat chatData={chats[user.login][activeChat]} />}
        </div>
      </div>
      <div
        className="offcanvas offcanvas-end"
        tabindex="-1"
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header">
          <h5 className="text-muted" id="offcanvasRightLabel">
            <i className="mdi mdi-information-outline"></i> Informações
          </h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <div className="d-flex flex-row justify-content-center align-items-center">
            <img
              src="https://picsum.photos/200"
              className="img-fluid rounded-circle shadow border mt-1"
            />
          </div>
          <div className="text-center mt-3">
            <strong className="fs-4">Outro caboclo</strong>
            <p className="text-muted">@outrocaboclo</p>
          </div>
          <div className="input-group ">
            <input
              id="search-doc"
              type="text"
              className="form-control"
              placeholder="Procurar documento"
              aria-label="Procurar"
              aria-describedby="button-addon2"
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              id="button-addon2"
            >
              <i className="fas fa-search"></i>
            </button>
          </div>
          <ul id="lista-docs" className="list-group mt-3">
            <li className="list-group-item">
              <div className="row">
                <div className="col-2">
                  <img
                    src="https://picsum.photos/200"
                    className="img-fluid border"
                  />
                </div>
                <div className="col-10">documento-de-teste.pdf</div>
              </div>
            </li>
            <li className="list-group-item">
              <div className="row">
                <div className="col-2">
                  <img
                    src="https://picsum.photos/400"
                    className="img-fluid border"
                  />
                </div>
                <div className="col-10">mais-um-de-teste.pdf</div>
              </div>
            </li>
            <li className="list-group-item">
              <div className="row">
                <div className="col-2">
                  <img
                    src="https://picsum.photos/300"
                    className="img-fluid border"
                  />
                </div>
                <div className="col-10">documento-novo-de-teste.pdf</div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Chats;
