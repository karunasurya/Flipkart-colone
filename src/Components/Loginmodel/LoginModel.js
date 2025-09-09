import React, { useState } from 'react'
import './LoginModel.css'
import {RxCross2} from 'react-icons/rx'
import supabase from '../../supabase'
import { useDispatch } from 'react-redux'
import { setUser, setuser } from '../../slice/Slice'


const LoginModel = ({ isOpen, setIsOpen }) => {

    const [loginType, setLoginType] = useState(true)

    const [email, setEmail] = useState('')

    const [password, setPassword] = useState('')

    const dispatch = useDispatch()


    const signup = async()=>{

        console.log('calling sign up')
        const {data,error} = await supabase.auth.signUp({
            email,
            password,
        })

        if(data.user){

            alert('Account created verify your email')
        }

        console.log(data,error)
    }


     
    const login = async()=>{
        const {data,error} = await supabase.auth.signInWithPassword({
            email,
            password,
        })
  console.log(data,error)
  if(error){
    alert(error ?.message)
    return
  }
  dispatch(setUser(data.user)) 
    }

   



    return isOpen ? (
        <div className='overlay' >
            <div className='LoginModel'>
                <div className='left'>
                    <div className='left-container'>
                        <p className='login-title'> Login</p>
                        <p className='login-des'>
                            Get access to your Orders,Wishlist and Recomendations
                        </p>
                    </div>

                    <div className='right'>
                        <input className='login-input' type='email' placeholder='Enter Your Email' value={email} onChange={(event) => setEmail(event.target.value)} />
                        <br />
                        <input className='login-input' type='password' placeholder='Enter Your Password' value={password} onChange={(event) => setPassword(event.target.value)} />

                        <p className='termsanco'>
                            By continuing, you agree to Flipkart's (' ')
                            <span style={{ color: 'blue' }}> Terms of use </span> and
                            <span style={{ color: 'blue' }}> Privacy Policy. </span>
                        </p>
                        {loginType ? (
                            <button className='login-btn' onClick={login}> Login</button>
                          
                        ):(
                            <button className='signup-btn' onClick={signup}> Singup</button>
                        )}

                        {
                            loginType ? (  <p  className='login-signup' onClick={()=>setLoginType(false)}> New to flipkart? Create an account </p>
                        
                        ) : (<p  className='login-signup' onClick={()=>setLoginType(true)}> already user? login to an account</p>)
                        }

                    </div>

                </div>
                  <div className='close' onClick={()=>setIsOpen(false)}>
                  <RxCross2 />
                  </div>
            </div>
        </div>
    ) : (<>  </>)
}

export default LoginModel