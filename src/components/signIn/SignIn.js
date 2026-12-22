import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { TOAST_MESSAGES } from "../../constants/Toastify";
import { verifyPassword } from "../../lib/password";
import { selectUsers, signedIn } from "../../redux/slice/AuthSlice";
import AuthForm from "../authForm/AuthForm";

const SignIn = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectUsers);

  const handleFinish = async ({ email, password }) => {
    const user = users.find((candidate) => candidate.email === email.toLowerCase());

    if (user && (await verifyPassword(password, user))) {
      toast.success(TOAST_MESSAGES.loginSuccessful);
      dispatch(signedIn(user.email)); // The route guard then shows the dashboard.
    } else {
      toast.error(TOAST_MESSAGES.incorrectInputs);
    }
  };

  return <AuthForm title="Sign in" buttonTitle="Sign in" onFinish={handleFinish} />;
};

export default SignIn;
