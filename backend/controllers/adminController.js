import bcrypt from 'bcrypt'
import validator from 'validator'
import { v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'


//API for adding doctor
const addDoctor = async (req,res) =>{
    try {
        const {name, email, password, speciality, fees, degree, experience, about, address, } = req.body;
        const imageFile = req.file;
        console.log({name, email, password, speciality, fees, degree, experience, about, address, });
        
        // Checking all data
        if(!name || !email ||!password ||!speciality || !fees || !degree || !experience || !about || !address){
            return res.json({
                success:false,
                message: "Missing Details"
            })
        }
        // checking email format 
        if(!validator.isEmail(email)){
            return res.json({success :false, message:"Enter valid email"}); 
        }

        //Checking iif password is strong or not
        if(password.length < 8){
            return res.json({success:false, message:"Please enter a Strong Password"});
        }

        //hashing Doctor Password 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        //Uploading image to Cloudinary
        const imageUpload = cloudinary.uploader.upload(imageFile.path,{resource_type: 'image'});
        const imageUrl = (await imageUpload).secure_url;
        
        //Uploading data to database
        const doctor = {
            name, 
            email,
            password:hashedPassword,
            image:imageUrl,
            speciality,
            fees,
            about,
            experience,
            date:Date.now(),
            degree,
            address : JSON.parse(address)
        }

        const newDoctor = new doctorModel(doctor);
        await newDoctor.save()

        res.json({success:true, message:"Doctor added to Databse succesfully"})
       
    } catch (error) {
        console.log(error);
        res.json({success:false, message:error.message})
    }
}

export {addDoctor}