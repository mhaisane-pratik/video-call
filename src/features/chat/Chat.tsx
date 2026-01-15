import { useState, useEffect, useRef } from "react";
import "./chat.css";

interface Message {
  id: number;
  text: string;
  sender: "me" | "other";
  time: string;
  senderName?: string;
}

interface User {
  id: number;
  name: string;
  avatarColor: string;
  status: "online" | "away" | "offline";
  lastMessage: string;
  unread?: number;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! How are you doing today?", sender: "other", senderName: "Sarah Jenkins", time: "2:45 PM" },
    { id: 2, text: "Hi Sarah! I'm doing great, thanks for asking 😊 Working on a new project.", sender: "me", time: "2:46 PM" },
    { id: 3, text: "That sounds exciting! When will it be ready? I can't wait to see it!", sender: "other", senderName: "Sarah Jenkins", time: "2:47 PM" },
    { id: 4, text: "Probably by Friday. I'll send you a preview tomorrow!", sender: "me", time: "2:48 PM" },
  ]);

  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Sarah Jenkins", avatarColor: "blue", status: "online", lastMessage: "That sounds exciting! When..." },
    { id: 2, name: "Design Team", avatarColor: "purple", status: "online", lastMessage: "Uploaded new assets", unread: 3 },
    { id: 3, name: "John Doe", avatarColor: "green", status: "away", lastMessage: "Meeting at 3 PM" },
    { id: 4, name: "Marketing", avatarColor: "pink", status: "offline", lastMessage: "Campaign analytics ready" },
    { id: 5, name: "Alex Morgan", avatarColor: "orange", status: "online", lastMessage: "Sent the files", unread: 1 },
  ]);

  const [input, setInput] = useState("");
  const [activeUser, setActiveUser] = useState<User>(users[0]);
  const [isTyping, setIsTyping] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    
    // Simulate reply after 1 second
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 2,
        text: "Thanks for your message! I'll get back to you soon.",
        sender: "other",
        senderName: activeUser.name,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1000);

    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
    document.documentElement.classList.toggle("dark-theme");
  };

  const handleUserClick = (user: User) => {
    setActiveUser(user);
    // Reset unread count when opening chat
    setUsers(prev => prev.map(u => 
      u.id === user.id ? { ...u, unread: 0 } : u
    ));
  };

  const getAvatarInitials = (name: string) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className={`chat-page ${theme}`}>
      {/* LEFT PANEL */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <h2>Zat Chat</h2>
          <input placeholder="Search or start new chat" />
        </div>

        <div className="chat-users">
          {users.map((user) => (
            <div
              key={user.id}
              className={`chat-user ${activeUser.id === user.id ? "active" : ""}`}
              onClick={() => handleUserClick(user)}
            >
              <div className="avatar-wrapper">
                <div className={`avatar ${user.avatarColor}`}>
                  {getAvatarInitials(user.name)}
                </div>
                <div className={`user-status ${user.status}`} />
              </div>
              <div className="chat-user-info">
                <h4>{user.name}</h4>
                <p>{user.lastMessage}</p>
              </div>
              {user.unread && user.unread > 0 && (
                <span className="unread-badge">{user.unread}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="chat-main">
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="avatar-wrapper">
              <div className={`avatar ${activeUser.avatarColor}`}>
                {getAvatarInitials(activeUser.name)}
              </div>
              <div className={`user-status ${activeUser.status}`} />
            </div>
            <div>
              <h3>{activeUser.name}</h3>
              <span>{activeUser.status === "online" ? "Online" : 
                     activeUser.status === "away" ? "Away" : "Offline"}</span>
            </div>
          </div>

          <div className="chat-header-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === "light" ? "🌙" : "☀️"}
            </button>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender === "me" ? "me" : "other"}`}
            >
              {msg.sender === "other" && (
                <div className="message-sender">{msg.senderName}</div>
              )}
              <p>{msg.text}</p>
              <span className="message-time">{msg.time}</span>
            </div>
          ))}
          
          {isTyping && (
            <div className="message-typing">
              <div className="typing-dot" />
              <div className="typing-dot" />
              <div className="typing-dot" />
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input">
          <div className="chat-input-wrapper">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message here..."
            />
            <div className="input-actions">
              <button className="input-action-btn">😊</button>
              <button className="input-action-btn">📎</button>
              <button className="input-action-btn">🎤</button>
            </div>
          </div>
          <button onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}