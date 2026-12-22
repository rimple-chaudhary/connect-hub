import Button from "@mui/material/Button";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectCurrentUserEmail } from "../../redux/slice/AuthSlice";
import { selectPeople, sendFriendRequest } from "../../redux/slice/FriendSlice";
import Person from "./Person";

const LABELS = { none: "Add friend", pending: "Pending", friends: "Friends" };

export default function People() {
  const dispatch = useDispatch();
  const currentUserEmail = useSelector(selectCurrentUserEmail);
  const people = useSelector(selectPeople);

  return (
    <section>
      <h2>People</h2>
      {people.length === 0 && <p>No one else has signed up in this browser yet.</p>}
      <ul className="people">
        {people.map(({ email, status }) => (
          <Person key={email} email={email}>
            <Button
              size="small"
              disabled={status !== "none"}
              onClick={() => dispatch(sendFriendRequest({ from: currentUserEmail, to: email }))}
            >
              {LABELS[status]}
            </Button>
          </Person>
        ))}
      </ul>
    </section>
  );
}
