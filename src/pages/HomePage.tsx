import React, { useEffect, useState } from 'react';
import LayoutComponents from '../components/Layout/LayoutComponents';
import ModalPost from '../components/Modal/ModalPost.tsx';
import banner from '../assets/banner.jpg';
import CardPost from '../components/Card/CardPost.tsx';
import { useNavigate } from 'react-router-dom';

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

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const handleGoToComments = (postId: number) => {
    navigate(`/posts/${postId}`);
  };

  const handleDeletePost = (postId: number) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
  };

  const openEditModal = (post: Post) => {
    setEditingPost(post);
    setEditModalVisible(true);
  };

  const closeEditModal = () => {
    setEditModalVisible(false);
    setEditingPost(null);
  };

  const handleEditPost = (id: number, updated: { title: string; email:string; body: string }) => {
    setPosts(prev =>
      prev.map(post => (post.id === id ? { ...post, ...updated } : post))
    );
  };

  useEffect(() => {
    Promise.all([
      fetch('https://jsonplaceholder.typicode.com/posts?_limit=9').then(res => res.json()),
      fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
    ])
      .then(([postsData, usersData]) => {
        setPosts(postsData);
        setUsers(usersData);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <LayoutComponents>
      <section
        className="content-section"
        id="overview-section"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '20px',
          padding: '60px 20px',
          color: 'white',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: '25px' }}>
          <strong>Express all your feelings</strong><br /> and share your precious moments everyday
        </h2>
        <p>
          <ModalPost
          mode='create'
          onClose={() => console.log('close')}
          />
        </p>
      </section>
      <br />

<section className="px-4 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <CardPost
    posts={posts}
    users={users}
    onDelete={handleDeletePost}
    onEdit={openEditModal}
    onCommentClick={handleGoToComments}
  />
</section>

      {editingPost && (
        <ModalPost
          mode='edit'
          visible={editModalVisible}
          onClose={closeEditModal}
          postData={editingPost}
          onUpdate={handleEditPost}
        />
      )}
    </LayoutComponents>
  );
};

export default HomePage;
