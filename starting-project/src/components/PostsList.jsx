import { useLoaderData } from 'react-router-dom';

// It's need to import for using funtions from each components
import Post from './Post';
import classes from'./PostsList.module.css';


//  Components for listing the posts 
function PostList () {
    const posts = useLoaderData(); 

    return (
        <>  
        {/* For adding any action to the componente we need to: 
            1. Define the action as a function before the return ()
            2. Making the call to the function in return whit a value as On...={functionName}
        */}
           
           
            { posts.length > 0 && (
                <ul className={classes.posts}>
                    {/* Transform post's array information into two values on HTML */}
                    {posts.map((post)=> <Post 
                        key={post.id}
                        id={post.id}
                        author={post.author} 
                        body={post.body} 
                />)}
            </ul>
            )}

            {/* Message when there is no posts on the list */}
            {posts.length === 0 && (
                <div style={{textAlign:'center', color: 'white'}}>
                    <h2> There are no posts yet.</h2>
                    <p>Start adding some posts to your feed!</p>
                </div>
            )}

        </>
    );   
}

export default PostList;