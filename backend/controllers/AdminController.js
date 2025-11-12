const todo_mern_model = require("../models/todo_mern_schema.js");

const add_todo = async (req,res)=>{
    try{
        // console.log(req.body,"req.body.data");
        const { title,status,createdOn} = req.body.data;
        // console.log(title,status,createdOn)

        const preexistingtitle = await todo_mern_model.findOne({ title });
        // console.log(preexistingtitle,"preexistingtitle");

        if (preexistingtitle) {
            return res.status(409).json({ success: false, message: 'todo already exists' });
        }

        const newtodo_data = new todo_mern_model({title,status,createdOn});

        await newtodo_data.save();

        res.status(201).json({ success: true, message: "todo added successfully" });


        }catch(error){
            console.log(error)
            res.status(500).json({message:error});
        }
}

const get_all_todo = async (req,res)=>{
   try{
        const allTodo = await todo_mern_model.find().sort({submittedAt:-1});

        res.status(200).json(allTodo);

        }catch(error){
            res.status(500).json({message:error});
        }
}

module.exports = {add_todo,get_all_todo};