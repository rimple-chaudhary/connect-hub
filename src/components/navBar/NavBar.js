import FavoriteIcon from "@mui/icons-material/Favorite";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectCurrentUserEmail, signedOut } from "../../redux/slice/AuthSlice";

function NavBar() {
  const dispatch = useDispatch();
  const email = useSelector(selectCurrentUserEmail);

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ gap: 2 }}>
        <FavoriteIcon aria-hidden="true" />
        <Typography variant="h6" component="h1" sx={{ flexGrow: 1, letterSpacing: ".2rem" }}>
          Amitié
        </Typography>
        <Typography noWrap sx={{ display: { xs: "none", sm: "block" } }}>
          {email}
        </Typography>
        <Button color="inherit" onClick={() => dispatch(signedOut())}>
          Log out
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;
