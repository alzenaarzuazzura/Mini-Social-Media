import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Card } from 'antd';
import Layout from '../components/Layout/LayoutComponents';
import Selects from '../components/Select/Selects';
import ModalComment from '../components/Modal/ModalComment';

interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface User {
  id: number;
  name: string;
}

const PostDetailPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [editCommentModalVisible, setEditCommentModalVisible] = useState(false);
  const [editingComment, setEditingComment] = useState<Comment | null>(null);


  useEffect(() => {
    if (id) {
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res => res.json())
        .then(data => {
          setPost(data);

          fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`)
            .then(res => res.json())
            .then(userData => setUser(userData));
        });

      fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
        .then(res => res.json())
        .then(data => setComments(data));
    }
  }, [id]);

  const openEditCommentModal = (comment: Comment) => {
  setEditingComment(comment);
  setEditCommentModalVisible(true);
};

const closeEditCommentModal = () => {
  setEditingComment(null);
  setEditCommentModalVisible(false);
};

const handleUpdateComment = (id: number, updated: { name: string; email: string; body: string }) => {
  setComments(prev =>
    prev.map(c => (c.id === id ? { ...c, ...updated } : c))
  );
};

const handleDeleteComment = (commentId: number) => {
  setComments(prev => prev.filter(c => c.id !== commentId));
};

const handleFindComment = (commentId: number) => {
  const comment = comments.find(c => c.id === commentId);
  if (comment) openEditCommentModal(comment);
};

  if (!post) return <p>Loading post...</p>;

  return (
    <Layout>
    <div className="p-4">
      <Card title={post.title}>
        <p>{post.body}</p>
        <p className="text-sm text-gray-500 mb-2">
          Posted by: <strong>{user?.name || 'Unknown User'}</strong>
        </p>
      </Card>

      <h3 className="mt-6 text-xl font-semibold">Comments</h3>
      <p>
        <ModalComment
        mode='create'
        onClose={() => console.log('close')}
      />
      </p>
      <div className="space-y-4 mt-2">
        {comments.map(comment => (
          <Card key={comment.id} title={comment.name}>
            <p>{comment.body}</p>
            <p className="text-sm text-gray-600 italic">From: {comment.email}</p>

          <div className='absolute top-2 right-2 z-10'>
            <Selects 
            type='comment'
            id={comment.id}
            onDelete={handleDeleteComment}
            onEditClick={handleFindComment}
            />
          </div>

          {editingComment && (
  <ModalComment
    mode='edit'
    visible={editCommentModalVisible}
    onClose={closeEditCommentModal}
    commentData={editingComment}
    onUpdate={handleUpdateComment}
  />
)}


          </Card>
        ))}
      </div>
    </div>
    </Layout>
  );
};

export default PostDetailPage;
