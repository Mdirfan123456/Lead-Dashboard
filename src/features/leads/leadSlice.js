import { createSlice } from "@reduxjs/toolkit";

const leadSlice = createSlice({
  name: "leads",
  initialState: {
    leads: [
      { id: 1, name: "John Doe", email: "john@example.com", phone: "1234567890", status: "New" },
      { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "9876543210", status: "Contacted" },
      { id: 3, name: "Bob Johnson", email: "bob@example.com", phone: "5551234567", status: "Converted" },
    ],
  },
  reducers: {
    addLead: (state, action) => {
      state.leads.push(action.payload);
    },
    updateStatus: (state, action) => {
      const lead = state.leads.find(l => l.id === action.payload.id);
      lead.status = action.payload.status;
    },
  },
});

export const { addLead, updateStatus } = leadSlice.actions;
export default leadSlice.reducer;
