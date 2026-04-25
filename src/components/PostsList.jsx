import { useState, useEffect } from "react";

import NewPost from "./NewPost";
import Post from "./post";
import classes from "./PostsList.module.css";

import Modal from "./Modal";
function PostsList({isModalVisible, onStopPosting}) {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchPosts() {         
            try {
                setIsLoading(true);
                
                let response = await fetch('http://localhost:8080/posts')
                let data = await response.json();
                //console.log(data);
                setPosts(data.posts);    
                
                setIsLoading(false);

                // .then((response) => {
                //     return await response.json();
                // })
                // .then((data) => {
                //     setPosts(data);
                // });
            }
            catch (error) {
                console.log('Failed to fetch posts!');
            }
            finally {
                console.log('Fetching posts completed!');
            }
        }

        fetchPosts();
    }, []);

        function addPostHandler(postedData) {
            fetch('http://localhost:8080/posts', {
                method: 'POST',
                body: JSON.stringify(postedData),
                headers: {
                    'Content-Type': 'application/json'
                },
                promise: console.log('Post added successfully!'),
                catch: console.log('Failed to add post!')
            })        

            setPosts((x) => {
                return [postedData, ...x];
            });
        }

    return (
        <>
            {isModalVisible &&  
                <Modal onClose={onStopPosting}>
                    <NewPost onCancel={onStopPosting} onAddPost={addPostHandler}   />
                </Modal>
            }

            {!isLoading && posts.length === 0 && (
                <h2 className={classes.noPosts}>No posts yet. Start adding some!</h2>
            )}

            {!isLoading && posts.length > 0 && 
                <ul className={classes.posts}>
                    {posts.map((x) => (
                        <Post key={x.id} author={x.author} body={x.body} />
                    ))}
                </ul>
            }

            {isLoading && <h2>Waiting 3 seconds...</h2>}
        </>
    );
}

export default PostsList;
