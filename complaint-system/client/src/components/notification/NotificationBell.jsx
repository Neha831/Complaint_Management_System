import React from "react";
import { useState } from "react";
import NotificationList from "./NotificationList";

function NotificationBell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bell-container">
      <div className="bell-icon" onClick={() => setOpen(!open)}>
        🔔
        <span className="count">4</span>
      </div>

      {open && (
        <div className="dropdown">
          <NotificationList />
        </div>
      )}
    </div>
  );
}

export default NotificationBell;