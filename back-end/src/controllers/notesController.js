import Note from "../models/Note.js";

export async function getAllNotes(req, res){
    try{
        const notes = await Note.find().sort({createdAt : -1});
        res.status(200).json(notes);
    }
    catch(error){
        console.error("Error in getAllNotes", error);
        res.status(500).json({message: "Internal server error."})
    }
}

export async function getNote(req, res){
    try{
        const note = await Note.findById(req.params.id);

        if(!note)
        {
            return res.status(404).json({message: "Note not found"});
        }
        else{
            res.status(200).json(note);
        }
            
    }   
    catch(error){
        console.error("Error in getNote", error);
        res.status(500).json({message: "Internal server error."})   
    }   
}

export async function updateNote(req, res){
    try{
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true});

        if(!updatedNote)
        {
            return res.status(404).json({message: "Note not found"});
        }
        else{
            res.status(200).json(updatedNote);
        }
    }   
    catch(error){
        console.error("Error in updateNote", error);
        res.status(500).json({message: "Internal server error."})   
    }    
}

export async function addNotes(req, res){
    try{
        const {title, content} = req.body;
        const note = new Note({title:title, content:content});

        const savedNote = await note.save();
        res.status(200).json(savedNote);
    }
    catch(error){
        console.error("Error in addNotes", error);
        res.status(501).json({message: "Internal server error."})
    }
    
}

export async function deleteNote(req, res){
    try{
        const deletedNote = await Note.findByIdAndDelete(req.params.id);

        if(!deletedNote)
        {
            return res.status(404).json({message: "Note not found"});
        }
        return res.status(200).json({
        message: "Note deleted successfully.",
        note: deletedNote
    });
    }
    catch(error){
        console.error("Error in deleteNote", error);
        res.status(500).json({message: "Internal server error."})   
    }    
}