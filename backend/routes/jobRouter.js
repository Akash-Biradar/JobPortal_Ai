import express from "express";
import { deletejob, getalljobs, getjobbyid, importJobs, postjob, updatejob } from '../controllers/jobController.js'
const jobRouter = express.Router();

//routes
jobRouter.post('/jobs/:adminid', postjob);
jobRouter.get('/jobs', getalljobs);
jobRouter.get('/jobs/:id', getjobbyid);
jobRouter.put('/jobs/:id/:adminid', updatejob);
jobRouter.delete('/jobs/:id/:adminid', deletejob);
jobRouter.post('/importjobs',importJobs);


export default jobRouter;