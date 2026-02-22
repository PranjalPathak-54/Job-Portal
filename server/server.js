import express from 'express'
import './config/instrument.js'
import cors from 'cors'
import * as Sentry from '@sentry/node'
import 'dotenv/config'
import connectDB from './config/db.js'
import { clearWebhooks } from './controller/Webhook.js'
const app=express()
await connectDB()
app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{
    res.send('Hello World')
})
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});
app.post('/webhook',clearWebhooks)
const PORT=process.env.PORT||4000;
Sentry.setupExpressErrorHandler(app)
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`))