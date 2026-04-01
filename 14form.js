import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

let app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {          // app.post for post method
    res.sendFile(path.join(__dirname, "14form.html"));
});



app.get("/submit", (req, res) => {
    let { name, email } = req.query;    /// req.body in post method
    let newuser = { name, email };
    let content = '';

    let readstream = fs.createReadStream("14newdata.json", "utf-8");

    readstream.on("data", (chunk) => {
        content += chunk;
    });

    readstream.on("end", () => {
        let users = [];
        if (content !== '') {
            users = JSON.parse(content);
        }

        users.push(newuser);

        let writestream = fs.createWriteStream("14newdata.json");
        writestream.write(JSON.stringify(users, null, 2));
        writestream.end();
    });

    readstream.on("error", () => {
        let users = [newuser];
        fs.writeFileSync("14newdata.json", JSON.stringify(users, null, 2));
    });

    res.send(`  <div style="font-family: Arial; text-align: center; margin-top: 40px;">
        <h2>Form Submitted Successfully ✅</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <a href="/" style="text-decoration:none; color:blue;">Go Back</a>
    </div>`);
});




import zlib from 'zlib'

let r=fs.createReadStream("14newdata.json")
let w=fs.createWriteStream("14newdata.json.gz")
let gzip=zlib.createGzip()
r.pipe(gzip).pipe(w)

app.listen(2004, () => {
    console.log("server is running");
});

///* INFO: ℹ️ */ middleware is a function that has access to the request and response objects and can modify them or perform some operations before sending the response to the client.