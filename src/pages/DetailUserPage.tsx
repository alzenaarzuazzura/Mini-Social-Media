import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LayoutComponents from "../components/Layout/LayoutComponents.tsx";
import Gallery from "../components/Gallery/Gallery.tsx";
import ModalPost from "../components/Modal/ModalPost.tsx";
import CardPost from "../components/Card/CardPost.tsx";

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
  username: string;
  email: string;
  address: {
    street: string;
    city: string;
  };
  company: {
    name: string;
  };
  website: string;
}

const DetailUserPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const handleGoToComments = (postId: number) => {
    navigate(`/posts/${postId}`);
  };

  const handleDeletePost = (postId: number) => {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));
  };

  const openEditModal = (post: Post) => {
    setEditingPost(post);
    setEditModalVisible(true);
  };

  const closeEditModal = () => {
    setEditModalVisible(false);
    setEditingPost(null);
  };

  const handleEditPost = (
    id: number,
    updated: { title: string; email:string; body: string }
  ) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === id ? { ...post, ...updated } : post))
    );
  };

  useEffect(() => {
    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then((res) =>
        res.json()
      ),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then((res) =>
        res.json()
      ),
    ])
      .then(([usersData, postsData]) => {
        setUser(usersData);
        setPosts(postsData);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <LayoutComponents>
      <div className="p-6">
        <h2>
          <strong>{user.name}</strong> 
        </h2>
        <p>
          <strong>Username:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Address:</strong> {user.address.street}, {user.address.city}
        </p>
        <p>
          <strong>Company:</strong> {user.company.name}
        </p>
        <p>
          <strong>Website:</strong> {user.website}
        </p>
      </div>
      <br />
      <h2>Photo</h2>
      <Gallery />
      <section>
        <h1>Post</h1>
        <CardPost
          posts={posts}
          users={user ? [user] : []}
          onDelete={handleDeletePost}
          onEdit={openEditModal}
          onCommentClick={handleGoToComments}
        />
      </section>

      {editingPost && (
        <ModalPost
          mode="edit"
          visible={editModalVisible}
          onClose={closeEditModal}
          postData={editingPost}
          onUpdate={handleEditPost}
        />
      )}
    </LayoutComponents>
  );
};

export default DetailUserPage;
