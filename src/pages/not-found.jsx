import {Link} from 'react-router';


const styles ={
    container:{
        textAlign:'center',
        padding:'80px 20px',
        color:'#fff'
    },
    title:{
        fontSize:'72px',
        marginBottom:'20px'
    },
    message:{
        fontSize:'18px',
        marginBottom:'30px'
    },
    link:{
        textDecoratoin:'none',
        color:'#007bf7',
        fontWeight:'bold'
    }
}

function NotFoundPage(props) {
    

    return (
        <div style={styles.container}>
        <h1 style={styles.title}>404</h1>
        <p style={styles.message}>Oops! The page you are looking for does not exist. </p>
        <Link style={styles.link} to='/'>Back to Home</Link>
        </div>
    );
}
export default NotFoundPage;