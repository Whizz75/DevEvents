'use client';

import { useState } from "react";
import Link from "next/link";

import EventsBtn from '@/components/EventsBtn';

const CreateEvent = () => {
  const [ submitted, setSubmitted ] = useState(true);
  
  
  return (
    <div id="create-event">
      { submitted ? (
        <div className="signup-card">
          <h1>We have received your event details!</h1>
          <p>Thank you for embracing the developer spirit, we'll join you at your event along with other devs. <br className="mb-1.5"/> Check out your event in the events page.</p>
          
          <EventsBtn />
          
          <p className="to-teal-100 text-sm"><strong>*</strong>Please note your event might take a couple minutes before appearing so check in after 30 minutes or so.</p> 
        </div> ) : (
          <form>
            <label>Title</label>
            <input />
          </form>
        )
      }
    </div>
  );
}

export default CreateEvent;