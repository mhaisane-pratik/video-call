export default function ChatHome() {
  return (
    <div className="chat-layout">
      <aside className="chat-list">
        <div className="chat-item">HR Team</div>
        <div className="chat-item">Project Alpha</div>
        <div className="chat-item">John Doe</div>
      </aside>

      <section className="chat-window">
        <header className="chat-header">Project Alpha</header>

        <div className="messages">
          <div className="msg received">Hello 👋</div>
          <div className="msg sent">Hi, how are you?</div>
        </div>

        <div className="chat-input">
          <input placeholder="Type a message..." />
          <button>Send</button>
        </div>
      </section>
    </div>
  );
}
