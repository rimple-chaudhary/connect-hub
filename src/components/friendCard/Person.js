import Avatar from "@mui/material/Avatar";
import React from "react";

export default function Person({ email, children }) {
  return (
    <li className="person">
      <Avatar aria-hidden="true">{email[0].toUpperCase()}</Avatar>
      <span className="person-email">{email}</span>
      {children}
    </li>
  );
}
