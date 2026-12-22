import Button from "@mui/material/Button";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  acceptFriendRequest,
  rejectFriendRequest,
  selectIncomingRequests,
} from "../../redux/slice/FriendSlice";
import Person from "./Person";

export default function FriendRequests() {
  const dispatch = useDispatch();
  const requests = useSelector(selectIncomingRequests);

  if (requests.length === 0) return null;

  return (
    <section>
      <h2>Friend requests</h2>
      <ul className="people">
        {requests.map(({ from, to }) => (
          <Person key={from} email={from}>
            <Button size="small" onClick={() => dispatch(acceptFriendRequest({ from, to }))}>
              Accept
            </Button>
            <Button size="small" color="error" onClick={() => dispatch(rejectFriendRequest({ from, to }))}>
              Reject
            </Button>
          </Person>
        ))}
      </ul>
    </section>
  );
}
