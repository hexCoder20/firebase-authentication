import {useState} from 'react';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import {useNavigate,Link} from 'react-router-dom';


function Signup(){
    const[email,setEmail] = useState('');
    const[password,setPassword] = useState('');
    const[error,setError] = useState('');

    const navigate = useNavigate();

    const handleSignup = async (e)=>{
        e.preventDefault();

        try{
            await createUserWithEmailAndPassword(auth,email,password);
            navigate('/dashboard');
        }catch(err){
            setError(err.message);
        }
    }

    return (
        <div className="auth-container">
            <form onSubmit={handleSignup}>

                <input type='email'
                placeholder='Email'
                value={email}
                onChange={(e)=>setEmail(e.target.value)} />

                <input type='password'
                placeholder='Password'
                value={password}
                onChange={(e)=>setPassword(e.target.value)} />

                <button type='submit'>Sign Up</button>
            </form>
            {error && <p className='error'>{error}</p>}
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    )
}

export default Signup;