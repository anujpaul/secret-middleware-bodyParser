import express from 'express';
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from 'body-parser';

// Required because `__dirname` is not available in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();

app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());


app.get('/',(req,res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post('/check',(req,res) => {

    
    res.send("name","Anuj");
});

app.post('/pressed',(req,res) => {

    
    res.sendFile(path.join(__dirname,"public", "receipe.html"));
});

app.listen(3000);