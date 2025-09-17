import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import BaseForm from '../Form/BaseForm';

interface ModalEditPostProps {
  mode: 'create' | 'edit';
  addText?: string; 
  visible?: boolean;
  onClose: () => void;
  postData?: {
    id?: number;
    title: string;
    email: string;
    body: string;
  };
  onUpdate?: (id: number, updated: { title: string; email: string; body: string }) => void;
}

const ModalEditPost: React.FC<ModalEditPostProps> = ({ mode, addText = 'Create Post', visible, onClose, postData, onUpdate }) => {

  const [open, setOpen] = useState(false);

  const isEdit = mode === 'edit';
  const isModalOpen = isEdit ? visible! : open;

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    if (!isEdit) setOpen(false);
    onClose();
  };

  const formatData = {
      id: postData?.id,
      name: postData?.title || '',
      email: postData?.email || '',
      body: postData?.body || '',
  }

  const handleFinish = async (values: { name: string; email: string; body: string }) => {
    try {
      if (isEdit && postData?.id !== undefined) {
        await fetch(`https://jsonplaceholder.typicode.com/posts/${postData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, id: postData.id }),
        });
      const formatValues = {
      title: values.name,
      email: values.email,
      body: values.body,
  }
        onUpdate?.(postData.id, formatValues);
      } else {
        await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
      }

      handleClose();
    } catch (error) {
      console.error('Submit failed:', error);
    }
  };

  return (
    <>
    {!isEdit && (
      <Button type='primary' onClick={handleOpen}>
        {addText}
      </Button>
    )}
    
    <Modal
      title={isEdit ? 'Edit Post' : 'Create Post'}
      open={isModalOpen}
      footer={false}
      onCancel={handleClose}
    >
      <BaseForm
        handleFinish={handleFinish}
        onSuccess={handleClose}
        initialValues={formatData}
        isEdit={isEdit}
        isComment='Post'
      />
    </Modal>
    </>
  );
};

export default ModalEditPost;
