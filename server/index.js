import express from 'express';
import cors from 'cors';
const app=express(); app.use(cors()); app.use(express.json());
const exceptions=[
 {id:'EX-10029', loan:'LN-24001822', type:'Cash not deposited', severity:'Critical', amount:82000, status:'Escalated', confidence:91},
 {id:'EX-10030', loan:'LN-24001893', type:'Amount mismatch', severity:'Medium', amount:14500, status:'Review', confidence:74},
 {id:'EX-10031', loan:'LN-24001944', type:'Missing reference ID', severity:'Low', amount:9850, status:'AI Suggested', confidence:68}
];
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'ReconAI Mock API'}));
app.get('/api/kpis',(req,res)=>res.json({accuracy:98.7,autoReconRate:87.4,openExceptions:1284,tatMinutes:11}));
app.get('/api/exceptions',(req,res)=>res.json(exceptions));
app.post('/api/reconcile/run',(req,res)=>res.json({jobId:'RECON-JOB-'+Date.now(),status:'started',message:'Daily reconciliation run triggered'}));
app.post('/api/exceptions/:id/resolve',(req,res)=>res.json({id:req.params.id,status:'resolved',resolution:req.body.resolution||'Auto adjustment posted'}));
app.listen(process.env.PORT||5000,()=>console.log('ReconAI API running on port',process.env.PORT||5000));
