const Note=require("../models/Note");

exports.getNotes=async(req,res) => {
    try {
        const notes=await Note.find({user :req.user}).sort({createdAt:-1});
        res.json(notes);
    } catch(error){
        res.json({error:error.message});
    }
};

exports.addNote=async(req,res) => {
    try {
        const {title, content} =req.body;
        const note=await Note.create({user:req.user,title,content});
        res.json(note);
    } catch(error){
        res.status(500).json({error:error.message});
    }
};

exports.updateNote= async(req,res) => {
    try {
        const updated = await Note.findOneAndUpdate(
            {_id:req.params.id,user:req.user},
            {$set:req.body},
            {new:true}
        );
        res.json(updated)
    } catch(error){
        res.status(500).json({error:error.message});
    }
}

exports.deleteNote = async(req,res) =>  {
    try {
        await Note.findOneAndDelete({
            _id:req.params.id,user:req.user
                });
                res.json({message:"Note deleted"})
    } catch(error){
        res.status(500).json({error:error.message});
    }
};