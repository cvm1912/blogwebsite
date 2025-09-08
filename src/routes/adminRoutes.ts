import { Request, Response } from "express";
import { Router } from "express";
import {adminSingup } from '../controller/adminAuthController';

const router = Router();

router.post('/signup',adminSingup)

export default router;