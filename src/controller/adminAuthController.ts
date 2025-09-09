import { Request, Response } from "express";
import { prisma } from '../config/prisma';
import bcrypt from 'bcrypt';
import { hashPassword } from "../utils/password";



export const adminSingup = async(req: Request, res:Response)=>{
    try{
        const {name,email, password} = req.body;

        // validate fields
        if(!name || !email || !password){
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        //  check if admin already exists
        const existingadmin  = await prisma.admin.findUnique({where:{email}})
        if(existingadmin){
            return res.status(400).json({
                message: "Admin already exists"
            })
        }

        // hash password
        const hashedPassword = await hashPassword(password);


       // create admin 
        const admin = await prisma.admin.create({
           data:{
                name,
                email,
                password: hashedPassword,
           }
        });

        const { password: _, ...adminData } = admin;
        console.log("Admin created successfully", adminData);

        return res.status(201).json({
            message: "Admin created successfully",
            admin: adminData,
        });

    }catch(error){
        console.log("Admin Signup Error: ", error);
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}


export const adminlogin = async (req: Request, res:Response)=>{
    try{
        const body = req.body || {};
        const {email, password} = body;


        if(!email || !password){
            return res.status(400).json({
                message: "email and password are required"
            });

        }

         // isEmail exist 
        const admin = await prisma.admin.findUnique({where:{email}});
        if(!admin){
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // compare password 
        const isPasswordValid = await bcrypt.compare(password,admin.password);
        if(!isPasswordValid){
            return res.status(400).json({
                message: "Password not match"
            });
        }

        const { password: _, ...adminData } = admin;
        return res.status(200).json({
            message: "Admin login successfully",
            admin: adminData,
        });
    }catch(error){
        console.log("Admin Login Error: ", error);
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}
