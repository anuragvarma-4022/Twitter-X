import NewPost from "./NewPost";
import Post from "./post";
import classes from "./PostsList.module.css";
import { useState } from "react";
import Modal from "./Modal";
function PostsList({isModalVisible, onStopPosting}) {
    const [enteredBody, setEnteredBody] = useState(''); 
    const [enteredAuthor, setEnteredAuthor] = useState('');
   
    
    function bodyChangeHandler(event) {    
        setEnteredBody(event.target.value); 
    }   

    function authorChangeHandler(event) {    
        setEnteredAuthor(event.target.value);    
    }
      

    return (
        <>
            {isModalVisible &&  
                <Modal onClose={onStopPosting}>
                    <NewPost onBodyChange={bodyChangeHandler} onAuthorChange={authorChangeHandler} onCancel={onStopPosting} />
                </Modal>
            }

            <ul className={classes.posts}>
                <Post author={enteredAuthor} message={enteredBody} />
                <Post author="Anurag" message="I love React!" />
            </ul>
        </>
    );
}

export default PostsList;
