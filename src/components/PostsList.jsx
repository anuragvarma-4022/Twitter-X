import { useState, useEffect } from "react";

import Post from "./Post";
import classes from "./PostsList.module.css";
import { useLoaderData } from "react-router-dom";


function PostsList() {
    const posts = useLoaderData();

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
            {posts.length === 0 && (
                <h2 className={classes.noPosts}>No posts yet. Start adding some!</h2>
            )}

            {posts.length > 0 && 
                <ul className={classes.posts}>
                    {posts.map((x) => (
                        <Post key={x.id} id={x.id} author={x.author} body={x.body} />
                    ))}
                </ul>
            }            
        </>
    );
}

export default PostsList;
