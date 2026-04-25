import classes from "./post.module.css";

function Post({author, body}) {
    // const names = ["Anurag", "Varma"]; 
    // const r= Math.random();

    // const chosenName = r > 0.5 ? names[1] : names[0];

    return (
        <div className={classes.post}>
            <p className={classes.author}>{author}:</p>
            <p className={classes.text}>{body}</p>            
        </div>
    );
}

export default Post;