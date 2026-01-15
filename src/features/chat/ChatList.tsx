export default function ChatList() {
  return (
    <aside className="chat-list">
      <h3>Chats</h3>

      {["HR Team", "Project Alpha", "John Doe"].map((chat) => (
        <div className="chat-item" key={chat}>
          <strong>{chat}</strong>
          <span className="unread">2</span>
        </div>
      ))}
    </aside>
  );
}
