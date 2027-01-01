import React, { useContext, useEffect } from 'react'
import { RouteContext } from '../../context/RouterContext'
import { faEnvelope, faExclamation } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useForm, ValidationError } from '@formspree/react';
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons';
import { Link } from 'react-router-dom';

const MainFeedback = () => {
    const {IsRouteDetails, setIsRouteDetails} = useContext(RouteContext);
    const {IssueType, setIssueType} = useContext(RouteContext);
    const {IssueDes, setIssueDes} = useContext(RouteContext);
    const {Email, setEmail} = useContext(RouteContext);

    const [state, handleSubmit] = useForm('mkjbezdl');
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
        <div className='flex flex-col w-full md:px-8 px-4 items-start justify-center gap-1'>
        <h1 className='md:text-2xl text-xl font-serif text-[#164b3a] '>Report An Issue</h1>
        </div> 
        
    <form onSubmit={handleSubmit} className='w-full flex items-center justify-center px-3 md:px-7 mt-3 '>
        <div className='w-full flex items-center md:items-start flex-col justify-center shadow-sm rounded-xl h-auto md:py-5 py-3 mb-7 '>
            <div className='flex flex-col w-full md:px-7 px-3 items-start justify-center gap-1'>
        <h1 className='md:text-xl text-xl font-serif text-[#164b3a] '>Something not right?</h1>
        <div className='flex flex-col items-start justify-center'>
        <h2 className='text-xs font-semibold text-zinc-600'>Help us keep Kashmir's travel information accurate.</h2>
        <h2 className='text-xs font-semibold text-zinc-600'>Tell us what went wrong.</h2>
        </div>
        </div> 
        
        <div className='w-9/10 px-5 mx-7 my-3 rounded-xl shadow-xs py-2 bg-[#ffffff] flex flex-col items-start justify-center'>
        
            <div className='flex flex-col items-start justify-center gap-4 my-2'>
                <label className='md:text-lg text-md font-semibold tracking-tight' htmlFor='issueType'>What's the issue?</label>
                <select onChange={(e) => {
                        setIssueType(e.target.value);
                    }} className='border-2 border-zinc-200 md:text-md text-sm rounded-md h-12 w-full outline-none md:w-100 px-1 font-semibold' name="issueType" id="issueType" required defaultValue=''>
                    <option className='' value="" disabled>Select an issue</option>
                    <option className='font-semibold tracking-tight' value="incorrect-fare">Incorrect fare</option>
                    <option className='font-semibold tracking-tight' value="incorrect-travel-time">Incorrect travel time</option>
                    <option className='font-semibold tracking-tight' value="missing-route-or-stop">Missing route or stop</option>
                    <option className='font-semibold tracking-tight' value="incorrect-transport-info">Incorrect transport information</option>
                    <option className='font-semibold tracking-tight' value="wrong-map-or-location">Wrong map/location</option>
                    <option className='font-semibold tracking-tight' value="technical-issue">Technical issue</option>
                    <option className='font-semibold tracking-tight' value="other">Other</option>
                </select>

                

                {IssueType == 'other' &&
                <div className='OtherInput flex items-center justify-start gap-1 w-full py-2.5 px-3 border-2 border-zinc-200 rounded-md'>
                    
                    <FontAwesomeIcon className='text-xs text-red-700' icon={faExclamation} />
                     
                    <input onChange={(e) => {
                        setIssueType(e.target.value)
                    }} type="text" required placeholder='Name the issue...' className='outline-none w-full text-sm font-semibold tracking-tight' />
                
                </div>
                }
                <ValidationError field="issueType" errors={state.errors} />
            </div>
            <div className='flex w-full flex-col items-start justify-center gap-4 mt-3'>
                <label className='text-lg font-semibold tracking-tight' htmlFor='issueType'>Describe the issue</label>   
                     
                    <textarea onChange={(e) => {
                        setIssueDes(e.target.value)
                    }} type="text" name='desIssue' required placeholder='Tell us what happened...' className='outline-none md:w-5/10 w-full border-2 px-3 py-1.5 rounded-md border-zinc-200 text-xs md:text-sm font-semibold tracking-tight resize-none'></textarea>
                    <ValidationError field="desIssue" errors={state.errors} />
                
                
            </div>
            <div className='flex w-full flex-col items-start justify-center gap-4 mt-5'>
                <label className='text-lg font-semibold tracking-tight' htmlFor='issueType'>Email (Optional)</label>   
                     
                    <div className='OtherInput flex items-center justify-start gap-2 w-full md:w-5/10 py-2.5 px-3 border-2 border-zinc-200 rounded-md'>
                    
                    <FontAwesomeIcon className='text-xs text-[#164b3a]' icon={faEnvelope} />
                     
                    <input onChange={(e) => {
                        setEmail(e.target.value)
                    }} type="email" name='email' required placeholder='yourname@gmail.com' className='outline-none w-full md:text-sm text-xs font-semibold tracking-tight' />
                    <ValidationError field="email" errors={state.errors} />
                
                </div>
            </div>
            

            <div className='flex items-center justify-start my-5'>
                <button type='submit' disabled={state.submitting} className='px-5 py-2 bg-[#164b3a] rounded-lg text-white font-semibold cursor-pointer hover:scale-98 active:scale-98 tracking-tighter'>{state.submitting? 'Sending...' : 'Submit Report'}</button>
            </div>
        
        
        </div>

        </div>
    </form>

        <div className='w-full flex items-center justify-center text-xs md:text-sm font-semibold tracking-tight text-zinc-500'>
            <p><FontAwesomeIcon className='text-xs text-[#164b3a]' icon={faCircleCheck} /> Your feedback helps improve RaastaKashmir.</p>
        </div>

    </div>
    
    
    
    </>
  )
}

export default MainFeedback