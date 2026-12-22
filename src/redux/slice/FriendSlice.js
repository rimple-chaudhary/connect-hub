import { createSelector, createSlice } from "@reduxjs/toolkit";
import { selectCurrentUserEmail, selectUsers } from "./AuthSlice";

const isBetween = (request, a, b) =>
  (request.from === a && request.to === b) || (request.from === b && request.to === a);

const FriendSlice = createSlice({
  name: "FriendSlice",
  initialState: { requests: [] }, // { from, to, accepted }
  reducers: {
    sendFriendRequest: (state, action) => {
      const { from, to } = action.payload;
      if (from === to || state.requests.some((request) => isBetween(request, from, to))) return;
      state.requests.push({ from, to, accepted: false });
    },
    acceptFriendRequest: (state, action) => {
      const { from, to } = action.payload;
      const request = state.requests.find((r) => r.from === from && r.to === to);
      if (request) request.accepted = true;
    },
    rejectFriendRequest: (state, action) => {
      const { from, to } = action.payload;
      state.requests = state.requests.filter((r) => !(r.from === from && r.to === to));
    },
  },
});

export const { sendFriendRequest, acceptFriendRequest, rejectFriendRequest } = FriendSlice.actions;

const selectRequests = (state) => state.FriendSlice.requests;

export const selectIncomingRequests = createSelector(
  [selectRequests, selectCurrentUserEmail],
  (requests, email) => requests.filter((r) => r.to === email && !r.accepted)
);

export const selectFriendEmails = createSelector(
  [selectRequests, selectCurrentUserEmail],
  (requests, email) =>
    requests
      .filter((r) => r.accepted && (r.from === email || r.to === email))
      .map((r) => (r.from === email ? r.to : r.from))
);

/** Everyone else, with where the friendship stands: "none", "pending" or "friends". */
export const selectPeople = createSelector(
  [selectUsers, selectRequests, selectCurrentUserEmail],
  (users, requests, email) =>
    users
      .filter((user) => user.email !== email)
      .map((user) => ({ email: user.email, request: requests.find((r) => isBetween(r, email, user.email)) }))
      // Requests waiting for this user's answer are listed separately.
      .filter(({ request }) => !request || request.accepted || request.from === email)
      .map(({ email: personEmail, request }) => ({
        email: personEmail,
        status: !request ? "none" : request.accepted ? "friends" : "pending",
      }))
);

export default FriendSlice.reducer;
