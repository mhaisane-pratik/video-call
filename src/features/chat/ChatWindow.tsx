export default function ChatWindow() {
  return (
    <section className="chat-window">
      <div className="chat-header">Project Alpha</div>

      <div className="messages">
        <div className="message received">Hello Team 👋</div>
        <div className="message sent">Good morning!</div>
      </div>

      <div className="chat-input">
        <input placeholder="Type a message..." />
        <button>Send</button>
      </div>
    </section>
  );
}
