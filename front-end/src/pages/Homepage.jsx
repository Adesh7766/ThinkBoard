import React, { useEffect } from 'react'
import Navbar from '../components/Navbar.jsx'
import RateLimit from '../components/RateLimit.jsx';
import { useState } from 'react'
import toast from 'react-hot-toast';
import Notecard from '../components/Notecard.jsx';
import api from '../lib/axios.js';
import NotesNotFound from '../components/NotesNotFound.jsx';
import { LoaderIcon } from 'lucide-react';

const Homepage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);  
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNotes = async () => {
      try{
        const res = await api.get("/notes");
        setNotes(res.data);
        setIsRateLimited(false);
      }
      catch(error){
        console.log("Error fetching notes", error);
        console.error("Error message:", error.message);
        console.error("Error response:", error.response);
        if(error.response?.status === 429){
          setIsRateLimited(true);
        }else{
          toast.error("Failed to fetch notes");
        }
      }
      finally{
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  return (
    <div className='min-h-screen'>
      <Navbar/>

      {isRateLimited && <RateLimit />}

      <div className='max-w-7xl mx-auto p-4 mt-6'>
        { loading && <div className='text-center text-primary py-10'>Loading notes.....
            <div className="flex justify-center"> {/* Added this wrapper div */}
              <LoaderIcon className="animate-spin size-10"/>
            </div>
          </div> 
        } 

        { !loading && notes.length === 0 && !isRateLimited && <NotesNotFound /> }

        { notes.length > 0 && !isRateLimited && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map((note) => (
                <Notecard key={note._id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Homepage