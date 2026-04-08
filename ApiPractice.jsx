import { useEffect, useState } from 'react';
import axios from 'axios';

function ApiPractice() {
  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({ title: '', body: '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setPosts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);
    try {
      if (editingPost) {
        const response = await axios.put(`https://jsonplaceholder.typicode.com/posts/${editingPost.id}`, formData);
        setPosts(posts.map(p => p.id === editingPost.id ? response.data : p));
        setEditingPost(null);
        setFormData({ title: '', body: '' });
      } else {
        const response = await axios.post('https://jsonplaceholder.typicode.com/posts', formData);
        setPosts([...posts, response.data]);
        setFormData({ title: '', body: '' });
      }
      setSubmitSuccess(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({ title: post.title, body: post.body });
  };

  const handleDelete = async (id) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setPosts(posts.filter(p => p.id !== id));
      setSubmitSuccess(true);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingPost(null);
    setFormData({ title: '', body: '' });
  };

  return (
    <div className="page">
      <div className="api-practice">
        <h1>API Practice</h1>
        {loading && <div className="status-message loading">Loading...</div>}
        {error && <div className="status-message error">Error: {error}</div>}
        {!loading && !error && (
          <>
            <form className="api-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title:</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Body:</label>
                <textarea
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  required
                />
              </div>
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {editingPost ? 'Update' : 'Submit'}
              </button>
              {editingPost && <button className="btn btn-secondary" type="button" onClick={handleCancelEdit}>Cancel</button>}
            </form>
            {submitting && <div className="status-message loading">{editingPost ? 'Updating...' : 'Submitting...'}</div>}
            {submitSuccess && <div className="status-message success">{editingPost ? 'Updated successfully!' : 'Submitted successfully!'}</div>}
            {submitError && <div className="status-message error">Error: {submitError}</div>}
            <table className="posts-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Body</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map(post => (
                  <tr key={post.id}>
                    <td>{post.id}</td>
                    <td>{post.title}</td>
                    <td>{post.body}</td>
                    <td className="actions">
                      <button className="btn btn-secondary" onClick={() => handleEdit(post)}>Edit</button>
                      <button className="btn btn-secondary" onClick={() => handleDelete(post.id)} disabled={submitting}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}

export default ApiPractice;