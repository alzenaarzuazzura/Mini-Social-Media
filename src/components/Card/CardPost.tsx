import React from 'react';
import { Card } from 'antd';
import { CommentOutlined } from '@ant-design/icons';
import Selects from '../Select/Selects.tsx';

interface Post {
  id: number;
  title: string;
  body: string;
  email: string;
  userId: number;
}

interface User {
  id: number;
  name: string;
}

interface Props {
  posts: Post[];
  users: User[];
  onDelete: (postId: number) => void;
  onEdit: (post: Post) => void;
  onCommentClick: (postId: number) => void;
}

const CardPost: React.FC<Props> = ({ posts, users, onDelete, onEdit, onCommentClick }) => {
  const getUserName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Unknown User';
  };

  return (
    <>
      {posts.map(post => (
        <Card
          key={post.id}
          style={{ height: '100%', position: 'relative' }}
          title={<div className="flex justify-between items-center">By: {getUserName(post.userId)}</div>}
        >
          <div className="absolute top-2 right-2 z-10">
            <Selects
              type='post'
              id={post.id}
              onDelete={onDelete}
              onEditClick={() => onEdit(post)}
            />
          </div>

          <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
          <p>{post.body}</p>

          <div className="mt-4 flex items-center gap-2">
            <CommentOutlined
              style={{ cursor: 'pointer' }}
              onClick={() => onCommentClick(post.id)}
            />
          </div>
        </Card>
      ))}
    </>
  );
};

export default CardPost;
