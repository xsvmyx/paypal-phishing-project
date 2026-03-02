const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
require('dotenv').config();


//Config
const PORT = process.env.PORT || 8080;
const FILE_NAME = process.env.FILE_NAME || 'logs.json';

// Middleware
app.use(cors()); 
app.use(express.json()); 



app.get('/', (req, res) => {
    res.send('phishing projet');
});



app.post('/api/login', (req, res) => {
    const dataToSave = {
        ...req.body,
        date: new Date().toISOString()
    };

    //check if file exist, if not create it with an empty array
    fs.readFile(FILE_NAME, 'utf8', (err, data) => {
        let json = [];

        if (!err && data) {
            try {
                
                json = JSON.parse(data);
            } catch (parseError) {
                console.error("Erreur de parsing, on repart à zéro");
            }
        }

       
        json.push(dataToSave);

        
        fs.writeFile(FILE_NAME, JSON.stringify(json, null, 4), (writeErr) => {
            if (writeErr) {
                return res.status(500).json({ error: "Erreur écriture" });
            }
            console.log("*Log ajouté au tableau JSON !");
            res.status(200).json({ status: "success" });
        });
    });
});




app.listen(PORT, () => {
    console.log(`====Backend prêt sur http://localhost:${PORT}====`);
});