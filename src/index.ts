import express from 'express';
import bodyParser from 'body-parser';
import { initializeDatabase } from './databases/db';
import router from './routes/auth.routes';

const app = express();

initializeDatabase().catch(console.error)
app.use(express.json())
app.use(bodyParser.json())

app.use(router)

app.listen(3000, () => console.log("App listening in port 3000"))

