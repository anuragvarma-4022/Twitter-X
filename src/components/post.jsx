import { Link } from "react-router-dom";
import classes from "./post.module.css";

function Post({id, author, body}) {
    // const names = ["Anurag", "Varma"]; 
    // const r= Math.random();

    // const chosenName = r > 0.5 ? names[1] : names[0];

    return (
        <li className={classes.post}>
            <Link to={id} >
                <p className={classes.author}>{author}:</p>
                <p className={classes.text}>{body}</p>            
            </Link>
        </li>
    );
}

export default Post;