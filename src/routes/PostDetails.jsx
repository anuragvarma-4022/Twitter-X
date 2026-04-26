import { useLoaderData, Link, useNavigate } from 'react-router-dom';

import Modal from '../components/Modal';
import classes from './PostDetails.module.css';

function PostDetails() {
  const post = useLoaderData();
  const navigate = useNavigate();
  const pageStyle = { position: 'relative', backgroundColor: '#c4a9e4' };

  function closeHandler() {
    navigate('..');
  }

  if (!post) {
    return (
      <Modal>
        <main className={classes.details} style={pageStyle}>
          <button
            type="button"
            onClick={closeHandler}
            aria-label="Close post details"
            style={{
              position: 'absolute',
              top: '0.75rem',
              right: '0.75rem',
              border: 'none',
              backgroundColor: '#34036c',
              color: '#e5d5f7',
              borderRadius: '999px',
              width: '2rem',
              height: '2rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            ×
          </button>
          <h1>Could not find post</h1>
          <p>Unfortunately, the requested post could not be found.</p>
          <p>
            <Link to=".." className={classes.btn}>
              Okay
            </Link>
          </p>
        </main>
      </Modal>
    );
  }
  return (
    <Modal>
      <main className={classes.details} style={pageStyle}>
        <button
          type="button"
          onClick={closeHandler}
          aria-label="Close post details"
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            border: 'none',
            backgroundColor: '#34036c',
            color: '#e5d5f7',
            borderRadius: '999px',
            width: '2rem',
            height: '2rem',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            fontSize: '1rem',
          }}
        >
          ×
        </button>
        <p className={classes.author}>{post.author}</p>
        <p className={classes.text}>{post.body}</p>
      </main>
    </Modal>
  );
}

export default PostDetails;

export async function loader({ params }) {
  const response = await fetch('http://localhost:8080/posts/' + params.id);
  const resData = await response.json();
  return resData.post;
}