import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { 
  FiVideo, FiMessageSquare, FiSettings, FiHome, FiCalendar, FiBell, 
  FiSun, FiMoon, FiMenu, FiUsers, FiClock, FiSearch, FiMail, FiGlobe,
  FiBarChart2, FiTrendingUp, FiChevronRight, FiPlay, FiDownload
} from "react-icons/fi";
import { BsCalendarEvent, BsFileEarmarkPlay } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import { MdOutlineOndemandVideo } from "react-icons/md";
import { RiTeamLine } from "react-icons/ri";
import { FaRegCircle, FaCircle } from "react-icons/fa";
import StatsCards from "./StatsCards";
import "./dashboard.css";

interface ChatItem {
  initials: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  color: string;
  status: 'online' | 'offline' | 'away';
}

interface MeetingItem {
  time: string;
  title: string;
  type: string;
  participants?: number;
  duration: string;
}

interface RecordingItem {
  id: number;
  title: string;
  date: string;
  duration: string;
  size: string;
  thumbnail: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  
  // Initialize theme from local storage or default to light
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : false; 
  });
  
  const [notifications, setNotifications] = useState(2);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeFeature, setActiveFeature] = useState("Home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Apply theme class to body
  useEffect(() => {
    const themeClass = isDarkMode ? 'dark-theme' : 'light-theme';
    document.body.className = themeClass;
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleFeatureClick = (label: string, onClick: () => void) => {
    setActiveFeature(label);
    onClick();
  };

  const features = [
    { icon: <FiHome />, label: "Home", active: activeFeature === "Home", onClick: () => navigate("/") },
    { icon: <FiMessageSquare />, label: "Chat", active: activeFeature === "Chat", onClick: () => navigate("/chat") },
    { icon: <FiCalendar />, label: "Calendar", active: activeFeature === "Calendar", onClick: () => navigate("/calendar") },
    { icon: <RiTeamLine />, label: "Teams", active: activeFeature === "Teams", onClick: () => navigate("/teams") },
    { icon: <BsFileEarmarkPlay />, label: "Recordings", active: activeFeature === "Recordings", onClick: () => navigate("/recordings") },
    { icon: <FaRegCircle />, label: "Files", active: activeFeature === "Files", onClick: () => navigate("/files") },
    { icon: <FaRegCircle />, label: "Projects", active: activeFeature === "Projects", onClick: () => navigate("/projects") },
  ];

  const quickActions = [
    { 
      icon: <FiVideo />, 
      label: "New Meeting", 
      lightColor: "#4F46E5", 
      darkColor: "#6366F1",
      gradient: "linear-gradient(135deg, #4F46E5 0%, #7C73FF 100%)",
      description: "Start an instant meeting", 
      onClick: () => navigate("/prejoin") 
    },
    { 
      icon: <FiSearch />, 
      label: "Join with Code", 
      lightColor: "#10B981", 
      darkColor: "#10B981",
      gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
      description: "Join using a meeting code", 
      onClick: () => navigate("/join") 
    },
    { 
      icon: <BsCalendarEvent />, 
      label: "Schedule", 
      lightColor: "#8B5CF6", 
      darkColor: "#8B5CF6",
      gradient: "linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)",
      description: "Plan meetings for later", 
      onClick: () => navigate("/schedule") 
    },
  ];

  const upcomingMeetings: MeetingItem[] = [
    { time: "3:15 PM", title: "Product Strategy Review", type: "Video Call", participants: 4, duration: "45 mins" },
    { time: "11:35 AM", title: "Client Presentation", type: "External Call", duration: "30 mins" },
    { time: "11:25 AM", title: "Team Sync", type: "Internal Meeting", duration: "30 mins" },
    { time: "11:20 AM", title: "Design Review", type: "Workshop", duration: "1 hour" }
  ];

  const recentChats: ChatItem[] = [
    { initials: "SJ", name: "Sarah Jenkins", lastMessage: "Can we review the slides?", time: "10:42 AM", unread: 0, color: "#4F46E5", status: 'online' },
    { initials: "DT", name: "Design Team", lastMessage: "John: I uploaded the new assets.", time: "09:15 AM", unread: 2, color: "#10B981", status: 'away' },
    { initials: "MC", name: "Michael Chen", lastMessage: "Thanks for the update! I will check...", time: "Yesterday", unread: 0, color: "#8B5CF6", status: 'offline' },
    { initials: "ED", name: "Emily Davis", lastMessage: "When is the deadline for the...", time: "Mon", unread: 0, color: "#F59E0B", status: 'online' },
    { initials: "DW", name: "David Wilson", lastMessage: "Sounds good.", time: "Mon", unread: 0, color: "#EF4444", status: 'away' }
  ];

  const recordings: RecordingItem[] = [
    { id: 1, title: 'Q4 Planning Session', date: 'Oct 24, 2024', duration: '45:22', size: '245 MB', thumbnail: '📊' },
    { id: 2, title: 'Product Launch Review', date: 'Oct 22, 2024', duration: '32:18', size: '180 MB', thumbnail: '🚀' },
    { id: 3, title: 'Team Retrospective', date: 'Oct 20, 2024', duration: '58:41', size: '320 MB', thumbnail: '🔄' },
  ];

  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className={`dashboard-app ${isDarkMode ? 'dark-theme' : 'light-theme'} ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">Z</div>
            <h1 className="sidebar-logo">ZAT Room</h1>
          </div>
          <div className="workspace-badge">
            <FiGlobe className="workspace-icon" />
            <span>Professional</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {features.map((feature, index) => (
            <button 
              key={index} 
              className={`nav-btn ${feature.active ? 'active' : ''}`}
              onClick={() => handleFeatureClick(feature.label, feature.onClick)}
            >
              <span className="nav-icon">{feature.icon}</span>
              <span className="nav-label">{feature.label}</span>
              {feature.active && <div className="nav-indicator" />}
              <FiChevronRight className="nav-chevron" />
            </button>
          ))}
        </nav>

        <div className="sidebar-projects">
          <h3 className="projects-title">Projects</h3>
          <div className="project-items">
            <button className="project-btn active">
              <FaCircle className="project-indicator active" />
              <span>Alpha Launch</span>
              <span className="project-badge">3</span>
            </button>
            <button className="project-btn">
              <FaCircle className="project-indicator" />
              <span>Q3 Planning</span>
              <span className="project-badge">12</span>
            </button>
            <button className="project-btn">
              <FaCircle className="project-indicator" />
              <span>UX Research</span>
              <span className="project-badge">5</span>
            </button>
          </div>
        </div>

        <div className="sidebar-footer">
          {/* Theme Toggle Button */}
          <button className="theme-toggle-sidebar" onClick={toggleTheme}>
            <div className="theme-icon-wrapper">
              {isDarkMode ? <FiSun /> : <FiMoon />}
            </div>
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          
          <button className="settings-btn" onClick={() => navigate("/settings")}>
            <FiSettings />
            <span>Settings</span>
          </button>

          <div className="company-info">
            <div className="company-logo">VT</div>
            <div className="company-details">
              <h4>Verzat Technologies</h4>
              <p className="company-email">
                <FiMail />
                <span>info@verzat.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="top-left">
            <button className="menu-toggle" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
              <FiMenu />
            </button>
            <h2 className="page-title">Dashboard</h2>
            {/* Theme Toggle in Top Bar for Mobile */}
            <button className="theme-toggle-mobile" onClick={toggleTheme}>
              {isDarkMode ? <FiSun /> : <FiMoon />}
            </button>
          </div>

          <div className="top-right">
            <div className="search-container">
              <FiSearch className="search-icon" />
              <input 
                type="text" 
                placeholder="Search for people, chats, or files..." 
                className="search-input"
              />
            </div>
            
            <button className="invite-btn" onClick={() => navigate("/invite")}>
              <span className="plus-icon">+</span>
              Invite
            </button>

            <button className="notification-btn" onClick={() => setShowNotifications(!showNotifications)}>
              <FiBell />
              {notifications > 0 && (
                <span className="notification-badge">{notifications}</span>
              )}
            </button>

            <button className="user-avatar" onClick={() => navigate("/profile")}>
              <div className="avatar-initials">V</div>
              <div className="avatar-status online"></div>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Welcome Section */}
          <div className="welcome-section">
            <div className="welcome-header">
              <h1 className="team-verzat-header">Team Verzat</h1>
              <div className="theme-indicator" onClick={toggleTheme}>
                {isDarkMode ? (
                  <div className="theme-indicator-content">
                    <FiSun />
                    <span>Light Mode</span>
                  </div>
                ) : (
                  <div className="theme-indicator-content">
                    <FiMoon />
                    <span>Dark Mode</span>
                  </div>
                )}
              </div>
            </div>
            <div className="welcome-text">
              <h1 className="greeting">Welcome back, Verzat Team</h1>
              <p className="date-info">
                {formattedDate} • <span className="meeting-count">12 meetings today</span>
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-section">
            <h2 className="section-title">
              Quick Actions
            </h2>
            <p className="section-subtitle">
              Instantly meet with your team, join an existing call, or schedule a sync for later.
            </p>
            <div className="quick-actions-grid">
              {quickActions.map((action, index) => (
                <button 
                  key={index}
                  className="quick-action-btn"
                  onClick={action.onClick}
                  style={{ 
                    background: isDarkMode 
                      ? action.gradient.replace('#4F46E5', '#6366F1').replace('#10B981', '#10B981').replace('#8B5CF6', '#8B5CF6')
                      : action.gradient 
                  } as React.CSSProperties}
                >
                  <div className="action-icon-wrapper">
                    <div className="action-icon" style={{ color: 'white' }}>
                      {action.icon}
                    </div>
                  </div>
                  <div className="action-content">
                    <h3>{action.label}</h3>
                    <p>{action.description}</p>
                  </div>
                  <div className="action-arrow">
                    <FiChevronRight />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="stats-section">
            <StatsCards isDarkMode={isDarkMode} />
          </div>

          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">
            {/* Left Column */}
            <div className="left-column">
              {/* Up Next Card */}
              <div className="up-next-card glass-card">
                <div className="card-header">
                  <div className="card-title-wrapper">
                    <h3>Upcoming Meetings</h3>
                    <span className="card-subtitle">Next 24 hours</span>
                  </div>
                  <button className="view-calendar-btn" onClick={() => navigate("/calendar")}>
                    View Calendar
                  </button>
                </div>
                
                <div className="up-next-content featured-meeting">
                  <div className="calendar-badge">
                    <div className="calendar-month">OCT</div>
                    <div className="calendar-date">24</div>
                  </div>
                  
                  <div className="next-meeting">
                    <div className="meeting-info">
                      <div className="meeting-type-badge">Strategy</div>
                      <h4>Product Strategy Review</h4>
                      <p className="meeting-meta">
                        <FiClock />
                        <span>3:15 PM • 45 mins</span>
                        <FiUsers />
                        <span>4 participants</span>
                      </p>
                      <div className="participant-avatars">
                        <div className="participant-avatar">SJ</div>
                        <div className="participant-avatar">MC</div>
                        <div className="participant-avatar">ED</div>
                        <div className="participant-avatar">+1</div>
                      </div>
                    </div>
                    <button className="join-now-btn">
                      <FiPlay />
                      Join Now
                    </button>
                  </div>
                </div>

                <div className="upcoming-list">
                  <h4 className="upcoming-title">Later Today</h4>
                  {upcomingMeetings.slice(1).map((meeting, index) => (
                    <div key={index} className="upcoming-meeting">
                      <div className="meeting-time-small">{meeting.time}</div>
                      <div className="meeting-details-small">
                        <h5>{meeting.title}</h5>
                        <div className="meeting-meta-small">
                          <span className="meeting-type">{meeting.type}</span>
                          <span>•</span>
                          <span>{meeting.duration}</span>
                        </div>
                      </div>
                      <button className="join-small-btn">Join</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Recent Chats */}
            <div className="right-column">
              <div className="recent-chats-card glass-card">
                <div className="card-header">
                  <div className="card-title-wrapper">
                    <h3>Recent Conversations</h3>
                    <span className="card-subtitle">Active chats</span>
                  </div>
                  <button className="view-all-btn" onClick={() => navigate("/chat")}>
                    View All
                  </button>
                </div>
                
                <div className="chats-list">
                  {recentChats.map((chat, index) => (
                    <div key={index} className="chat-item" onClick={() => navigate("/chat")}>
                      <div className="chat-avatar-wrapper">
                        <div 
                          className="chat-avatar" 
                          style={{ backgroundColor: chat.color + '20', color: chat.color }}
                        >
                          {chat.initials}
                        </div>
                        <div className={`status-indicator ${chat.status}`}></div>
                      </div>
                      <div className="chat-content">
                        <div className="chat-header">
                          <h4>{chat.name}</h4>
                          <span className="chat-time">{chat.time}</span>
                        </div>
                        <p className="chat-message">{chat.lastMessage}</p>
                      </div>
                      {chat.unread > 0 && (
                        <div className="chat-badge">{chat.unread}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Recordings Section */}
              <div className="recordings-card glass-card">
                <div className="card-header">
                  <div className="card-title-wrapper">
                    <h3>Recent Recordings</h3>
                    <span className="card-subtitle">Available for 30 days</span>
                  </div>
                  <button className="view-all-btn" onClick={() => navigate("/recordings")}>
                    View All
                  </button>
                </div>
                
                <div className="recordings-list">
                  {recordings.map((recording) => (
                    <div key={recording.id} className="recording-item" onClick={() => navigate("/recordings")}>
                      <div className="recording-thumbnail">
                        <div className="thumbnail-icon">{recording.thumbnail}</div>
                        <div className="play-overlay">
                          <FiPlay />
                        </div>
                      </div>
                      <div className="recording-details">
                        <h4>{recording.title}</h4>
                        <div className="recording-meta">
                          <span>{recording.date}</span>
                          <span>•</span>
                          <span>{recording.duration}</span>
                          <span>•</span>
                          <span>{recording.size}</span>
                        </div>
                      </div>
                      <button className="download-btn" onClick={(e) => {
                        e.stopPropagation();
                        // Handle download
                      }}>
                        <FiDownload />
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="storage-info">
                  <div className="storage-header">
                    <span>Storage Usage</span>
                    <span>1.2 GB / 5 GB</span>
                  </div>
                  <div className="storage-bar">
                    <div className="storage-progress" style={{ width: '24%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}