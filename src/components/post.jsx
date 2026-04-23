import classes from "./post.module.css";

function Post(props) {
    // const names = ["Anurag", "Varma"]; 
    // const r= Math.random();

    // const chosenName = r > 0.5 ? names[1] : names[0];

    return (
        <div className={classes.post}>
            <p className={classes.text}>{props.message}</p>
            <p className={classes.author}>{props.author}</p>
        </div>
    );
}

export default Post;