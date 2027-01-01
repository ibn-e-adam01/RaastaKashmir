import React, { useContext, useEffect } from 'react'
import { RouteContext } from '../../context/RouterContext'
import { faEnvelope, faExclamation , faUser} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useForm, ValidationError } from '@formspree/react';
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons';
import { Link } from 'react-router-dom';
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';

const MainContact = () => {
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {IssueType, setIssueType} = useContext(RouteContext);
    const {IssueDes, setIssueDes} = useContext(RouteContext);
    const {ContactEmail, setContactEmail} = useContext(RouteContext);
    const {ContactName, setContactName} = useContext(RouteContext);
    const {ContactMessage, setContactMessage} = useContext(RouteContext);
    const {ContactSubject, setContactSubject} = useContext(RouteContext);

    const [state, handleSubmit] = useForm('mkjbepyd');
    useEffect(() => {
        setIsRouteDetails(true);
    },[]);

     if (state.succeeded) {
    return (
        <div className='flex flex-col items-center justify-start w-full relative md:top-15 h-screen top-19 px-4 font-semibold tracking-tight'>
      <div className="p-4 text-[#164b3a] bg-green-100 rounded-md">
        Thanks for your message! We will get back to you soon.
      </div>
      <div className='flex items-center justify-start my-5'>
                <Link to='/' onClick={() => {
                    setIsRouteDetails(false);
                }} className='px-5 py-2 bg-[#164b3a] rounded-lg text-white font-semibold tracking-tighter'>Go Back to Home</Link>
            </div>
      </div>
    );
  } 

  return (
    
    <>
    
    
    <div className='w-full h-screen mb-18 flex items-center justify-start relative top-19 md:top-9 flex-col'>
        
    <form onSubmit={handleSubmit} className='w-full flex items-center justify-center px-3 md:px-7 mt-3 '>
        <div className='w-full flex items-center md:items-start flex-col justify-center shadow-sm rounded-xl h-auto md:py-5 py-3 mb-7 '>
            <div className='flex flex-col w-full md:px-7 px-3 items-start justify-center gap-1'>
        <h1 className='md:text-xl text-xl font-serif text-[#164b3a] '>Get in touch</h1>
        <div className='flex flex-col items-start justify-center'>
        <h2 className='text-xs font-semibold text-zinc-600'>Have a question or want to connect with us?</h2>
        <h2 className='text-xs font-semibold text-zinc-600'>We'd be happy to hear from you.</h2>
        </div>
        </div> 
        
        <div className='w-9/10 px-5 mx-7 my-3 rounded-xl shadow-xs py-2 bg-[#ffffff] flex flex-col items-start justify-center'>
        
            <div className='flex w-full flex-col items-start justify-center gap-4 mt-5'>
                <label className='text-lg font-semibold tracking-tight' htmlFor='name'>Name</label>   
                     
                    <div className='flex items-center justify-start gap-2 w-full md:w-5/10 py-2.5 px-3 border-2 border-zinc-200 rounded-md'>
                    
                    <FontAwesomeIcon className='text-xs text-[#164b3a]' icon={faUser} />
                     
                    <input onChange={(e) => {
                        setContactName(e.target.value)
                    }} type="text" name='name' required placeholder='Enter your name' className='outline-none w-full md:text-sm text-xs font-semibold tracking-tight' />
                    <ValidationError field="name" errors={state.errors} />
                
                </div>
            </div>
            <div className='flex w-full flex-col items-start justify-center gap-4 mt-5'>
                <label className='text-lg font-semibold tracking-tight' htmlFor='email'>Email address</label>   
                     
                    <div className='flex items-center justify-start gap-2 w-full md:w-5/10 py-2.5 px-3 border-2 border-zinc-200 rounded-md'>
                    
                    <FontAwesomeIcon className='text-xs text-[#164b3a]' icon={faEnvelope} />
                     
                    <input onChange={(e) => {
                        setContactEmail(e.target.value)
                    }} type="email" name='email' required placeholder='Enter your email ' className='outline-none w-full md:text-sm text-xs font-semibold tracking-tight' />
                    <ValidationError field="email" errors={state.errors} />
                
                </div>
            </div>
            <div className='flex w-full flex-col items-start justify-center gap-4 mt-5'>
                <label className='text-lg font-semibold tracking-tight' htmlFor='subject'>Subject</label>   
                     
                    <div className='flex items-center justify-start gap-2 w-full md:w-5/10 py-2.5 px-3 border-2 border-zinc-200 rounded-md'>
                    
                    <FontAwesomeIcon className='text-xs text-[#164b3a]' icon={faEnvelope} />
                     
                    <input onChange={(e) => {
                        setContactSubject(e.target.value)
                    }} type="text" name='subject' required placeholder="What's this regarding?" className='outline-none w-full md:text-sm text-xs font-semibold tracking-tight' />
                    <ValidationError field="subject" errors={state.errors} />
                
                </div>
            </div>
            <div className='flex w-full flex-col items-start justify-center gap-4 mt-5'>
                <label className='text-lg font-semibold tracking-tight' htmlFor='message'>Message</label>   
                     
                   
                     
                    <textarea onChange={(e) => {
                        setContactMessage(e.target.value);
                    }} name="message" id="" className='py-2.5 md:text-sm text-xs font-semibold tracking-tight md:w-5/10 w-full resize-none px-3 border-2 border-zinc-200 rounded-md' placeholder='Write your message...'></textarea>
                    <ValidationError field="message" errors={state.errors} />
                
                
            </div>
            

            <div className='flex items-center justify-start my-5'>
                <button type='submit' disabled={state.submitting} className='px-5 py-2 bg-[#164b3a] rounded-lg text-white font-semibold cursor-pointer hover:scale-98 active:scale-98 tracking-tighter'>{state.submitting? 'Sending...' : 'Send Message'}</button>
            </div>
        
        
        </div>

        <div className='w-9/10 shadow-xs py-3 flex flex-col gap-1 items-start justify-center px-3 bg-[#ffffff] rounded-xl mx-7'>
        
        <label className='text-lg font-semibold tracking-tighter' htmlFor="ConnectOtherWays">Other ways to connect</label>

        <div className='flex items-center justify-center gap-1 text-sm font-semibold tracking-tighter'>

        <FontAwesomeIcon icon={faLinkedinIn} />
        <a className='hover:underline active:underline' href="https://www.linkedin.com/in/asrar-firdoos-637170428/">
        Linked In
        </a>
                
        </div>
        <div className='flex items-center justify-center gap-1 text-sm font-semibold tracking-tighter'>

        <FontAwesomeIcon icon={faGithub} />
        <a className='hover:underline active:underline' href="https://github.com/ibn-e-adam01">
        GitHub
        </a>
                
        </div>
        </div>

        </div>
    </form>

    </div>
    
    
    
    </>
  )
}

export default MainContact