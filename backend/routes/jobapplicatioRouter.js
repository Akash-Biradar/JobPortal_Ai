import express from 'express'

const jobApplicationRouter = express.Router();
import { applyjob, deleteapplication, getapplicationofparticularjob, getapplicationsoflogineduser, updateapplication } from '../controllers/jobapplicationController.js';


jobApplicationRouter.post('/apply/:jobid/:userid', applyjob);
jobApplicationRouter.get('/apply/:userid', getapplicationsoflogineduser);
jobApplicationRouter.get('/apply/:jobid', getapplicationofparticularjob);

jobApplicationRouter.put('/apply/:id', updateapplication);
jobApplicationRouter.delete('/apply/:id', deleteapplication)



export default jobApplicationRouter;