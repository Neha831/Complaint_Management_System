import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [
    {
      id: 1,
      type: "success",
      title: "Complaint Resolved",
      message: "CMP-003 'Broken street light' resolved",
      time: "5 min ago",
      isNew: true,
    },
    {
      id: 2,
      type: "info",
      title: "Status Update",
      message: "CMP-001 is now In Progress",
      time: "2 hrs ago",
      isNew: true,
    },
    {
      id: 3,
      type: "warning",
      title: "Action Required",
      message: "Provide more info for CMP-002",
      time: "1 day ago",
      isNew: false,
    },
  ],
};

const notificationSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    removeNotification: (state, action) => {
      state.data = state.data.filter((n) => n.id !== action.payload);
    },
    addNotification: (state, action) => {
      state.data.unshift(action.payload);
    },
  },
});

export const { removeNotification, addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;