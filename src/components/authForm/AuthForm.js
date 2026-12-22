import { Button, Form, Input } from "antd";
import React from "react";
import { Link } from "react-router-dom";
import { VALIDATION_MESSAGES } from "../../constants/Message";
import { PASSWORD_PATTERN } from "../../constants/Pattern";
import "./AuthForm.scss";

const EMAIL_RULES = [
  { required: true, message: VALIDATION_MESSAGES.EMAIL_INPUT_MESSAGE },
  { type: "email", message: VALIDATION_MESSAGES.EMAIL_VALID_MESSAGE },
];

const PASSWORD_RULES = [{ required: true, message: VALIDATION_MESSAGES.PASSWORD_VALID_MESSAGE }];

const NEW_PASSWORD_RULES = [
  ...PASSWORD_RULES,
  { pattern: PASSWORD_PATTERN, message: VALIDATION_MESSAGES.PASSWORD_PATTERN_MESSAGE },
];

const CONFIRM_RULES = [
  { required: true, message: VALIDATION_MESSAGES.CONFIRM_PASSWORD_MESSAGE },
  ({ getFieldValue }) => ({
    validator: (_, value) =>
      !value || getFieldValue("password") === value
        ? Promise.resolve()
        : Promise.reject(new Error(VALIDATION_MESSAGES.CONFIRM_PASSWORD_ERROR_MESSAGE)),
  }),
];

const AuthForm = ({ isSignUpForm = false, title, buttonTitle, onFinish }) => (
  <main className="auth-page">
    <section className="auth-card">
      <p className="auth-brand">Amitié</p>
      <h1>{title}</h1>

      <Form name="auth" layout="vertical" requiredMark={false} onFinish={onFinish}>
        <Form.Item name="email" label="Email" validateFirst rules={EMAIL_RULES}>
          <Input autoComplete="email" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          validateFirst
          rules={isSignUpForm ? NEW_PASSWORD_RULES : PASSWORD_RULES}
        >
          <Input.Password autoComplete={isSignUpForm ? "new-password" : "current-password"} />
        </Form.Item>

        {isSignUpForm && (
          <Form.Item
            name="confirm"
            label="Confirm password"
            dependencies={["password"]}
            validateFirst
            rules={CONFIRM_RULES}
          >
            <Input.Password autoComplete="new-password" />
          </Form.Item>
        )}

        <Button type="primary" htmlType="submit" size="large" block>
          {buttonTitle}
        </Button>
      </Form>

      <p className="auth-switch">
        {isSignUpForm ? (
          <>
            Already have an account? <Link to="/signin">Sign in</Link>
          </>
        ) : (
          <>
            New here? <Link to="/signup">Create an account</Link>
          </>
        )}
      </p>
    </section>
  </main>
);

export default AuthForm;
