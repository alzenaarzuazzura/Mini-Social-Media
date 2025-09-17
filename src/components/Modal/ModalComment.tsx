import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import BaseForm from '../Form/BaseForm.tsx';

interface ModalCommentProps {
  mode: 'create' | 'edit';
  addText?: string; 
  visible?: boolean; 
  onClose: () => void;
  commentData?: {
    id: number;
    name: string;
    email: string;
    body: string;
  };
  onUpdate?: (id: number, updated: { name: string; email: string; body: string }) => void;
}

const ModalComment: React.FC<ModalCommentProps> = ({
  mode,
  addText = 'Add Comment',
  visible,
  onClose,
  commentData,
  onUpdate
}) => {
  
  const [open, setOpen] = useState(false);

  const isEdit = mode === 'edit';
  const isComment = 'Comment'
  const isModalOpen = isEdit ? visible! : open;

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    if (!isEdit) setOpen(false);
    onClose();
  };

    const handleFinish = async (values: { name: string; email: string; body: string }) => {
    try {
      if (isEdit && commentData?.id !== undefined) {
        await fetch(`https://jsonplaceholder.typicode.com/comments/${commentData.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, id: commentData.id }),
        });
        onUpdate?.(commentData.id, values);
      } else {
        await fetch('https://jsonplaceholder.typicode.com/comments', {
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
        <Button type="primary" onClick={handleOpen}>
          {addText}
        </Button>
      )}

      <Modal
        title={isEdit ? 'Edit Comment' : 'Add Comment'}
        open={isModalOpen}
        footer={false}
        onCancel={handleClose}
      >
        <BaseForm
          handleFinish={handleFinish}
          onSuccess={handleClose}
          initialValues={commentData}
          isEdit={isEdit}
          isComment={isComment}
        />
      </Modal>
    </>
  );
};

export default ModalComment;
