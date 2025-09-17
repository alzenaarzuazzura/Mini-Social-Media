import React, { useEffect } from 'react';
import { Form as AntdForm, Input, Button } from 'antd';

const { TextArea } = Input;

interface BaseFormProps {
  onSuccess: () => void;
  initialValues?: {
    id?: number;
    name: string;
    email: string;
    body: string;
  };
  isEdit?: boolean;
  isComment?:string;
  handleFinish: (values: { name: string; email: string; body: string }) => void;
}

const BaseForm: React.FC<BaseFormProps> = ({
  initialValues,
  isEdit = false,
  isComment,
  handleFinish
}) => {
  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (initialValues) form.setFieldsValue(initialValues);
  }, [initialValues]);

//   const handleFinish = async (values: { name: string; email: string; body: string }) => {
//     try {
//       if (isEdit && initialValues?.id !== undefined) {
//         await fetch(`https://jsonplaceholder.typicode.com/comments/${initialValues.id}`, {
//           method: 'PUT',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({ ...values, id: initialValues.id }),
//         });
//         onUpdate?.(initialValues.id, values);
//       } else {
//         await fetch('https://jsonplaceholder.typicode.com/comments', {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify(values),
//         });
//       }

//       onSuccess();
//       form.resetFields();
//     } catch (error) {
//       console.error('Submit failed:', error);
//     }
//   };

  return (
    <AntdForm
      form={form}
      onFinish={handleFinish}
      labelCol={{ span: 6 }}
      wrapperCol={{ span: 16 }}
      layout="horizontal"
      style={{ maxWidth: 600 }}
    >
      <AntdForm.Item
        label="Name"
        name="name"
        rules={[{ required: true, message: 'Please input name!' }]}
      >
        <Input />
      </AntdForm.Item>
      <AntdForm.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: 'Please input email!' },
          { type: 'email', message: 'Please enter a valid email!' },
        ]}
      >
        <Input />
      </AntdForm.Item>
      <AntdForm.Item
        label={isComment}
        name="body"
        rules={[{ required: true, message: 'Please input a comment!' }]}
      >
        <TextArea rows={4} />
      </AntdForm.Item>
      <AntdForm.Item wrapperCol={{ offset: 6, span: 16 }}>
        <Button type="primary" htmlType="submit">
          {isEdit ? 'Update' : 'Submit'}
        </Button>
      </AntdForm.Item>
    </AntdForm>
  );
};

export default BaseForm;
