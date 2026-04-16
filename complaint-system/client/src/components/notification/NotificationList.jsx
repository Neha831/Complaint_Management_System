import React from "react";
import { useState } from "react";
import { FaCheckCircle, FaInfoCircle, FaExclamationCircle } from "react-icons/fa";
import "../../styles/NotificationList.css";

const iconMap = {
  success: <FaCheckCircle className="icon success" />,
  info: <FaInfoCircle className="icon info" />,
  warning: <FaExclamationCircle className="icon warning" />,
};

function NotificationList() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "success",
      title: "Complaint Resolved",
      message: "Your complaint CMP-003 'Broken street light' has been resolved.",
      time: "5 minutes ago",
      isNew: true,
    },
    {
      id: 2,
      type: "info",
      title: "Status Update",
      message: "Complaint CMP-001 status changed to 'In Progress'",
      time: "2 hours ago",
      isNew: true,
    },
    {
      id: 3,
      type: "warning",
      title: "Action Required",
      message: "Please provide additional information for complaint CMP-002",
      time: "1 day ago",
      isNew: true,
    },
    {
      id: 4,
      type: "success",
      title: "Complaint Acknowledged",
      message: "Your complaint CMP-004 has been acknowledged and assigned to our team.",
      time: "2 days ago",
      isNew: false,
    },
    {
      id: 5,
      type: "info",
      title: "Admin Response",
      message: "Administrator has responded to your complaint CMP-001",
      time: "3 days ago",
      isNew: false,
    },
  ]);

  const removeNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  return (
    <div className="notification-page">
      <h1>🔔 Notifications</h1>
      <p className="subtitle">
        Stay updated with your complaint status and important alerts
      </p>

      {notifications.map((item) => (
        <div key={item.id} className="notification-card">
          <div className="left">
            {iconMap[item.type]}
          </div>

          <div className="middle">
            <div className="top-row">
              <h3>{item.title}</h3>
              {item.isNew && <span className="badge">New</span>}
            </div>

            <p>{item.message}</p>
            <span className="time">{item.time}</span>
          </div>

          <button className="close-btn" onClick={() => removeNotification(item.id)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default NotificationList;