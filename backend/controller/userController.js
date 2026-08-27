import User from "../model/userModel.js";

// user create /post
export const createUser = async (req , res) =>{
    try {
        
        const NewUser  = new User(req.body)
        
        const {email} = NewUser;

        const emailExist = await User.findOne({email})
       
        if(emailExist){
           return res.status(400).json({message:"User Already Exist"})
        }

        const saveUser = await NewUser.save();
        res.status(200).json({message:"User Created Sucessfully!", saveUser})
      
    } 
    catch (error) {
        res.status(500).json({message : error.message})
        
    }
}

// get users from database
export const getAllUsers = async (req , res)=>{
    try {
        const Userdata = await User.find();
        if(!Userdata){
            return res.status(500).json({mesggae:"User Not found"})
        }
        res.status(200).json({mesggae:"User fetch sccessfully!",Userdata})
        
    } 
    catch (error) {
        res.status(500).json({mesagge:error.message})
        
    };
}

// get user by id
export const getUserbyId = async(req ,res)=>{
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({message:"User not found"}) 
        }
        return res.status(200).json({message:"User fetch Successfully", user})
        
    } 
    catch (error) {
        return res.status(500).json({mesagge: error.message})
        
    }
}

// updte user
export const updateUser = async (req , res) =>{
    try {
         const userId = req.params.id;
         console.log("id",userId)
         const user = await User.findById(userId)
         if(!user){
            return res.status(404).json({
                sucess:false,
                message:"User Not found"
            })
         }

         const update = await User.findByIdAndUpdate(userId, req.body, {new: true} );
          return res.status(200).json({
            sucess:true,
            message:"User updated Succesfully!",
            update
         })


    }
     catch (error) {
        return res.status(500).json({
            sucess:false,
            message:"Something Worng in server side",
            messageError: error.messageError,
        })
        
    }
}

// user delete 

export const userDelete = async (req, res)=>{
    try {
        const userId = req.params.id;

        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({message:"User Not found"})
        }

         await User.findByIdAndDelete(userId)
        res.status(200).json(
            {success:true,
                
                  message:"User Deleted Successfully!"
                })
        
    } catch (error) {
        
    }
}
