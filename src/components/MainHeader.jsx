import { MdPostAdd, MdMessage } from 'react-icons/md';

import classes from './MainHeader.module.css';
import { Link } from 'react-router-dom';


function MainHeader() {
  return (
    <header className={classes.header}>
      <div className={classes.brand}>
        <h1 className={classes.logo}>
          <MdMessage />
          Twitter-X
        </h1>
        <h3 className={classes.subtitle}>Let the world know...</h3>
      </div>
      <p>
        <Link to="/new-post" className={classes.button} >
          <MdPostAdd size={18} />
          New Post
        </Link>
      </p>
    </header>
  );
}

export default MainHeader;
