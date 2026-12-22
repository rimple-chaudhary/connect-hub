import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { TOAST_MESSAGES } from "../../constants/Toastify";
import { hashPassword } from "../../lib/password";
import { selectUsers, signedUp } from "../../redux/slice/AuthSlice";
import AuthForm from "../authForm/AuthForm";

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector(selectUsers);

  const handleFinish = async (values) => {
    const email = values.email.toLowerCase();
    if (users.some((user) => user.email === email)) {
      toast.error(TOAST_MESSAGES.errorExistEmail);
      return;
    }

    dispatch(signedUp({ email, ...(await hashPassword(values.password)) }));
    toast.success(TOAST_MESSAGES.signupSuccessful);
    navigate("/signin");
  };

  return <AuthForm isSignUpForm title="Sign up" buttonTitle="Register" onFinish={handleFinish} />;
};

export default SignUp;
