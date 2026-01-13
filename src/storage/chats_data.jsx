let chats = {
  admin: {
    user: {
      friendLogin: "user",
      friendName: "Хрюша",
      friendAvatar: "avatars/user_avatar.png",
      lastMessege: { time: "10:05", text: "Текст второго сообщения." },
      messeges: [
        { sender: "admin", time: "10:00", text: "Текст сообщения." },
        { sender: "user", time: "10:05", text: "Текст второго сообщения." },
      ],
    },
    user2: {
      friendLogin: "user2",
      friendName: "Хомяк",
      friendAvatar: "avatars/user2_avatar.png",
      lastMessege: { time: "10:05", text: "Текст второго сообщения." },
      messeges: [
        { sender: "admin", time: "11:00", text: "Текст сообщения." },
        { sender: "user2", time: "11:05", text: "Текст второго сообщения." },
      ],
    },
  },
  user: {
    admin: {
      friendLogin: "admin",
      friendName: "Админ",
      friendAvatar: "avatars/admin_avatar.png",
      lastMessege: { time: "10:05", text: "Текст второго сообщения." },
      messeges: [
        { sender: "admin", time: "10:00", text: "Текст сообщения." },
        { sender: "user", time: "10:05", text: "Текст второго сообщения." },
      ],
    },
    admin2: {
      friendLogin: "admin2",
      friendName: "Админ2.0",
      friendAvatar: "avatars/admin2_avatar.png",
      lastMessege: { time: "10:05", text: "Текст второго сообщения." },
      messeges: [
        { sender: "admin2", time: "11:00", text: "Текст сообщения." },
        { sender: "user", time: "11:05", text: "Текст второго сообщения." },
      ],
    },
  },
};

export { chats };
