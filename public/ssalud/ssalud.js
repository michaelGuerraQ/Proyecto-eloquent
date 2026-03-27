require('dotenv').config({
    path: __dirname + "/.env"
});
const express = require("express");
const app = express();
const fs = require("fs");
const path = require("path");
const axios = require("axios");

const { shortMessages, sleep, getSys } = require("./data/util");

app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, "html"));

app.get("/", (req, res) => {
    res.statusCode = 200;
    return res.render(__dirname + "/html/home.ejs");
});

app.get("/chat/controls", async (req, res) => {
    let data = await getSys();
    res.statusCode = 200;
    return res.render(__dirname + "/html/controls.ejs", {
        systems: data
    });
});

app.post("/chat/controls", express.json(), async (req, res) => {
    try {
        let body = req.body;

        try {
            if (body.password.toString().trim().length > 0) {
                body.password = body.password.toString();
            } else {
                throw new Error("error");
            }
        } catch (error) {
            body.password = null;
        }

        if (typeof body.password === "undefined") {
            throw new Error("error");
        }

        if (body.password != process.env.PASSWORD) {
            res.statusCode = 403;
            return res.json({ "error": "PASSWORD_WRONG" });
        }

        try {
            if (body.default.toString().trim().length > 0) {
                body.default = body.default.toString();
            } else {
                throw new Error("error");
            }
        } catch (error) {
            body.default = null;
        }

        try {
            if (body.message_initial.toString().trim().length > 0) {
                body.message_initial = body.message_initial.toString();
            } else {
                throw new Error("error");
            }
        } catch (error) {
            body.message_initial = null;
        }

        try {
            if (body.description.toString().trim().length > 0) {
                body.description = body.description.toString();
            } else {
                throw new Error("error");
            }
        } catch (error) {
            body.description = null;
        }

        let i = 0;
        while (i < body.others.length) {
            try {
                let data = body.others[i];

                try {
                    if (body.others[i].message.toString().trim().length > 0) {
                        body.others[i].message = body.others[i].message.toString();
                    } else {
                        throw new Error("error");
                    }
                } catch (error) {
                    body.others[i].message = null;
                }

                try {
                    if (body.others[i].description.toString().trim().length > 0) {
                        body.others[i].description = body.others[i].description.toString();
                    } else {
                        throw new Error("error");
                    }
                } catch (error) {
                    body.others[i].description = null;
                }

                try {
                    if (body.others[i].system.toString().trim().length > 0) {
                        body.others[i].system = body.others[i].system.toString();
                    } else {
                        throw new Error("error");
                    }
                } catch (error) {
                    body.others[i].system = null;
                }
            } catch (error) {
                i = i;
            }

            i++;
        }

        try {
            delete body.password;
        } catch (error) {
            body = body;
        }

        fs.writeFileSync(__dirname + "/data/system.json", JSON.stringify(body), { encoding: "utf-8" });

        res.statusCode = 200;
        return res.json({ "message": "OK" });
    } catch (error) {
        res.statusCode = 500;
        return res.json({ "error": "INTERNAL_SERVER_ERROR" });
    }
});

app.get("/chat", async (req, res) => {
    let data = await getSys();
    let sys = req.query.sys;

    res.statusCode = 200;
    return res.render(__dirname + "/html/chat.ejs", {
        systems: JSON.stringify(data),
        id: sys != undefined ? sys : null
    });
});

app.post("/chat", express.json(), async (req, res) => {
    try {
        let body = req.body;
        let ms_ = body.messages;

        if (body.system != null) {
            ms_.unshift({
                role: "user",
                content: "Debes utilizar y asimilar esta información como referencia para la conversación: " + body.system.toString()
            });
        }

        let request = await axios.post("https://nexra.aryahcr.cc/api/chat/gpt", { "messages": ms_ }, {
            headers: { 'Content-Type': 'application/json', "x-token": "aryah" }
        });

        if (request.status != 200) throw new Error("error");

        request = request.data;
        let id = request.id;
        let response = null;
        let data = true;
        let err = false;

        while (data) {
            await sleep(1000);
            response = await axios.get('https://nexra.aryahcr.cc/api/chat/task/' + encodeURIComponent(id));
            response = response.data;

            switch (response.status) {
                case "pending": data = true; break;
                case "error":
                case "not_found": err = true;
                case "completed": data = false; break;
            }
        }

        if (err) throw new Error("error");

        res.statusCode = 200;
        return res.json(response);

    } catch (error) {
        res.statusCode = 500;
        return res.json({ "error": "INTERNAL_SERVER_ERROR" });
    }
});

app.get("/images/:q(*)", (req, res) => {
    try {
        let file_ = __dirname + "/images/" + req.params.q;
        if (fs.existsSync(file_) && fs.statSync(file_).isFile()) {
            res.statusCode = 200;
            return res.sendFile(file_);
        } else throw new Error("error");
    } catch (error) {
        res.statusCode = 404;
        return res.send("404 not found");
    }
});

app.get("/css/:q(*)", (req, res) => {
    try {
        let file_ = __dirname + "/css/" + req.params.q;
        if (fs.existsSync(file_) && fs.statSync(file_).isFile()) {
            res.statusCode = 200;
            return res.sendFile(file_);
        } else throw new Error("error");
    } catch (error) {
        res.statusCode = 404;
        return res.send("404 not found");
    }
});

app.get("/js/:q(*)", (req, res) => {
    try {
        let file_ = __dirname + "/js/" + req.params.q;
        if (fs.existsSync(file_) && fs.statSync(file_).isFile()) {
            res.statusCode = 200;
            return res.sendFile(file_);
        } else throw new Error("error");
    } catch (error) {
        res.statusCode = 404;
        return res.send("404 not found");
    }
});

app.use((req, res) => {
    res.statusCode = 404;
    return res.send("404 not found");
});

app.use((err, req, res, next) => {
    res.statusCode = 404;
    return res.send("404 not found");
});

// ✅ Puerto por defecto si no existe .env
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`✅ Servidor Express corriendo en http://localhost:${PORT}`);
});
