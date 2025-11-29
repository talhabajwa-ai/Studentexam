import React from "react";
import {
  Card,
  Input,
  Button,
  Typography,
  Layout,
  Menu,
  Form,
  message,
} from "antd";
import { Link, useNavigate } from "react-router-dom";

const { Text, Title } = Typography;
const { Header } = Layout;

const SignUp = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    // Savea credentials in local Storage
    localStorage.setItem("user", JSON.stringify(values));
    message.success("Account created successfully!");
    navigate("/login"); // goes to login after signup
  };

  return (
    <>
     
  

      <Card
        style={{ margin: "auto", width: 400,
          borderRadius: 15,
          boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.1)",
          padding: 25,
          backgroundColor: "white",}}
      >
        <Title level={3} style={{ textAlign: "center" }}>
          Create Account
        </Title>
        <Text
          style={{ display: "block", textAlign: "center", marginBottom: 20 }}
        >
          Please sign up to book appointment
        </Text>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              {
                required: true,
                type: "email",
                message: "Please enter a valid email",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              block
              htmlType="submit"
              style={{
                marginBottom: 10,
                color: "white",
                backgroundColor: "blue",
              }}
            >
              Create account
            </Button>
          </Form.Item>
        </Form>

        <Text style={{ display: "block", textAlign: "center" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "blue" }}>
            Login here
          </Link>
        </Text>
      </Card>
    </>
  );
};

export default SignUp;
