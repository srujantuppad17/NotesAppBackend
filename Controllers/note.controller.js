import Note from "../models/note.models.js";
export const createNote=async(req,res)=>{

    try{
        const {title,content}=req.body;
        if(!title || !content){
            return res.status(400).json({
                success:false,
                message:"All field are required"
            });
        }
        const newNote=new Note({title,content})
        await newNote.save();
        res.status(201).json(newNote);
        console.log("note craeted")


    }
    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
}
export const getNotes=async(req,res)=>{
    try{
        const notes=await Note.find().sort({createdAt:-1});
        res.status(200).json(notes);

    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}
export const updateNote=async(req,res)=>{
    try{
        const {title,content}=req.body;
        const upadtedNote=await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
        if(!upadtedNote){
    return res.status(404).json({message:"Note not found"});
}

res.status(200).json(upadtedNote);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}
export const deleteNote=async(req,res)=>{
    try{
        const deletenote=await Note.findByIdAndDelete(req.params.id);
        if(!deletenote){
            res.status(404).json({message:"Note Not found"})

        }
        res.status(200).json({message:"Note deleted sucessfully"})
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
}



