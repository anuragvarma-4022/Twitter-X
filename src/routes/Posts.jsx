import { Outlet } from "react-router-dom";
import PostsList from "../components/PostsList";

function Posts() {
  // return <h1>Hello World!</h1>;

  return (
    <>
    <Outlet />
      <main>
        <PostsList  />
      </main> 
    </>
  );
           
}

export default Posts;

export async function loader() {
  let response = await fetch('http://localhost:8080/posts')
  let data = await response.json();
  //console.log(data);
  return data.posts;
}