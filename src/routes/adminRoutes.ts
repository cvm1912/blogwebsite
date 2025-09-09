import { Request, Response } from "express";
import { Router } from "express";
import {adminSingup, adminlogin} from '../controller/adminAuthController';

const router = Router();

router.post('/signup',adminSingup)
router.post('/login', adminlogin)

export default router;