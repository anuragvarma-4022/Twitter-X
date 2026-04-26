import { Form, Link, redirect } from 'react-router-dom';
import classes from './NewPost.module.css';
import Modal from "../components/Modal";

function NewPost({ onAddPost }) {    

  return (
    <Modal>
    <Form method="post" className={classes.form} >
      <p>
        <label htmlFor="body">Text</label>
        <textarea id="body" name="body" required rows={3} />
      </p>
      <p>
        <label htmlFor="name">Your name</label>
        <input type="text" id="name" name="author" required />
      </p>
      <p className={classes.actions}>
        <Link to="..">Cancel</Link>
        <button type="submit">Add Post</button>
      </p>
    </Form>
    </Modal>
  );
}

export default NewPost;

export async function action({ request }) {
    const formData = await request.formData();
    const postedData = Object.fromEntries(formData);    
    //console.log(data);    
    const response = await fetch('http://localhost:8080/posts', {
            method: 'POST',
            body: JSON.stringify(postedData),
            headers: {
                'Content-Type': 'application/json'
            },
            promise: console.log('Post added successfully!'),
            catch: console.log('Failed to add post!')
        })     
        
    return redirect('/');
  }
