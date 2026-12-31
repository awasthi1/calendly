import express, {Express} from 'express';
import userRouter from './routers/user.router';
import { errorHandler } from './middleware/errormiddleware';
import { routeNotFoundHandler } from './middleware/routenotfoundmiddleware';

const app:Express = express();

// Middleware to parse incoming requests with JSON payloads, URL-encoded data, and plain text
//app.use is a middle ware registering function and if e register it, its available for all routes and will be executed in the order it was registered
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());


app.get('/health',(_req, res)=>{
  console.log(`Health check endpoint hit at ${new Date().toISOString()}`);
  res.json({
    status: 'ok!!!',
    timestamp: new Date().toISOString()
  })
})

app.use('/api/users', userRouter);

app.use(routeNotFoundHandler);

app.use(errorHandler)

export default app;