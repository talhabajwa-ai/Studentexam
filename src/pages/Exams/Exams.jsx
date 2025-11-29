import React, { useState, useEffect } from "react";
import {
  Card,
  Layout,
  Table,
  Menu,
  Dropdown,
  Avatar,
  Button,
  Form,
  Modal,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Tag,
  Space,
} from "antd";
import { Link } from "react-router-dom";
import { UserOutlined } from "@ant-design/icons";
import Header from "../../Components/Header/Header";

const Exams = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [exams, setExams] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState("");
  const [form] = Form.useForm();

  const subjects = JSON.parse(localStorage.getItem("subjects")) || [];
  const teachers = JSON.parse(localStorage.getItem("teachers")) || [];
  const lectures = JSON.parse(localStorage.getItem("lectures")) || [];
  const students = JSON.parse(localStorage.getItem("students")) || [];

  useEffect(() => {
    const storedExams = JSON.parse(localStorage.getItem("exams")) || [];
    setExams(storedExams);
  }, []);

  useEffect(() => {
    localStorage.setItem("exams", JSON.stringify(exams));
  }, [exams]);

  const getNextId = (items) => {
    if (!items || items.length === 0) return 1;
    const maxId = Math.max(...items.map((it) => Number(it.id || 0)));
    return maxId + 1;
  };



  const handleExam = (values) => {
    const nextId = getNextId(exams);
    const marks = values.marks || {};

    // Calculate stats
    const totalMarks = Object.values(marks).reduce(
      (acc, m) => acc + (parseFloat(m) || 0),
      0
    );
    const totalStudents = Object.keys(marks).length;
    const avgMarks =
      totalStudents > 0 ? (totalMarks / totalStudents).toFixed(2) : 0;

    let passCount = 0;
    let failCount = 0;
    Object.values(marks).forEach((mark) => {
      if (mark >= 33) passCount++;
      else failCount++;
    });

    const newExam = {
      ...values,
      id: nextId,
      key: nextId,
      totalStudents,
      averageMarks: avgMarks,
      passCount,
      failCount,
      date: values.date ? values.date.format("YYYY-MM-DD") : "",
    };

    setExams([...exams, newExam]);
    setModalVisible(false);
    form.resetFields();
  };

  const handleDelete = (id) => {
    const updated = exams.filter((exam) => exam.id !== id);
    setExams(updated);
  };

  const columns = [
    { title: "Exam Name", dataIndex: "examName", key: "examName" },
    {
      title: "Lecture",
      dataIndex: "lectures",
      key: "lectures",
      render: (lectures) =>
      lectures && lectures.length > 0 ? (
      lectures.map((sub, index) => (
      <Tag
         color={["blue", "green", "purple", "magenta", "cyan"][index % 5]}
         key={index}
       >
         {sub}
      </Tag>
          ))
        ) : (
          <Tag color="default">No lectures</Tag>
        )
      
    },
    {
      title: "Teacher",
      dataIndex: "teacher",
      key: "teacher",
      render: (text) =>
        text ? <Tag color="green">{text}</Tag> : <Tag color="default">N/A</Tag>,
    },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Students", 
      dataIndex: "students", 
      key: "students",
      render: (students) =>
      students && students.length > 0 ? (
      students.map((sub, index) => (
      <Tag
         color={["blue", "green", "purple", "magenta", "cyan"][index % 5]}
         key={index}
       >
         {sub}
      </Tag>
          ))
        ) : (
          <Tag color="default">No students</Tag>
        ),
     },
    { title: "Average Marks", dataIndex: "averageMarks", key: "averageMarks" },
    {
      title: "Pass",
      dataIndex: "passCount",
      key: "passCount",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Fail",
      dataIndex: "failCount",
      key: "failCount",
      render: (text) => <Tag color="red">{text}</Tag>,
    },
    {

  title: "Student Marks",
  dataIndex: "marks",
  key: "marks",
  render: (marks) =>
    marks ? (
      <Space size={[0, 4]} wrap>
        {Object.entries(marks).map(([student, mark]) => (
          <Tag
            key={student}
            color={mark >= 33 ? "green" : "red"}
            style={{ fontWeight: 500 }}
          >
            {student}: {mark} ({mark >= 33 ? "Pass" : "Fail"})
          </Tag>
        ))}
      </Space>
    ) : (
      ""
    ),

    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button type="primary" onClick={() => handleDelete(record.id)}>
          Delete
        </Button>
      ),
    },
  ];

  return (
    <>
      <Layout>
        <Header
          style={{
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 40px",
          }}
        >
          
        </Header>

        <div>
          <Card
  
            style={{ margin: "10px" }}
            title="Exams List"
            extra={<Button type="primary" onClick={() => setModalVisible(true)}>Create Exam</Button>}
          >
            <Table dataSource={exams} columns={columns} />
          </Card>
        </div>
      </Layout>

      <Modal
        title="Create Exam"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={false}
        width={700}
      >
        <Form form={form} onFinish={handleExam} layout="vertical">
          <Form.Item name="examName" label="Exam Name" rules={[{ required: true }]}>
            <Input placeholder="Exam name"/>
            
          </Form.Item>

           <Form.Item name="lectures" label="Lectures" rules={[{ required: true }]}>
  <Select mode="multiple" placeholder="Select Lectures">
    {lectures.map((item) => (
      <Select.Option key={item.id} value={item.name}>
        {item.name}
      </Select.Option>
    ))}
  </Select>
        </Form.Item>


           <Form.Item name="teacher" label="Teacher" rules={[{ required: true }]}>
            <Select placeholder="Select Teacher">
             {teachers.map((item) => (
            <Select.Option key={item.id} value={item.name}>
             {item.name}
             </Select.Option>
             ))}
            </Select>
            </Form.Item>

          <Form.Item name="students" label="Students" rules={[{ required: true }]}>
            <Select mode="multiple" placeholder="Select Students">
              {students.map((item) => (
                <Select.Option key={item.id} value={item.name}>
                  {item.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="date" label="Date" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

<Form.Item label="Enter Student Marks">
  <Form.Item noStyle shouldUpdate={(prev, curr) => prev.students !== curr.students}>
    {() => {
      const selectedStudents = form.getFieldValue("students") || [];
      return selectedStudents.map((student) => (
        <Form.Item
          key={student}
          label={student}
          name={["marks", student]}
          rules={[{ required: true, message: "Please enter marks" }]}
        >
          <InputNumber min={0} max={100} placeholder="Enter marks" />
        </Form.Item>
      ));
    }}
  </Form.Item>
</Form.Item>


          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form>
      </Modal>
    </>
  );
};

export default Exams;