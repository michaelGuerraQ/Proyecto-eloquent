const fs = require("fs");

async function shortMessages(messages, total){
    return new Promise(async (res, rej) => {
        try {
            let new_messages = [];
            let total_messages = messages.length;
            let before_messages = [];
            let bf2_messages = [];

            if(total_messages > total){
                total_messages = total_messages;
                let i = 0;
                let data = null;
    
                while(total_messages > 0){
                    if(i < total){
                        try {
                            data = messages[total_messages];
                            if(data != undefined && data != null){
                                before_messages.push(data);
                            }
                        } catch (error) {
                            before_messages = before_messages;
                        }
    
                        i++;
                        total_messages--;
                    } else {
                        i = 99;
                        total_messages = -1;
                    }
                }
    
                total_messages = before_messages.length - 1;
                while(total_messages > -1){
                    try {
                        data = before_messages[total_messages];
                        if(data != undefined && data != null){
                            bf2_messages.push(data);
                        }
                    } catch (error) {
                        bf2_messages = bf2_messages;
                    }
    
                    total_messages--;
                }

                total_messages = 0;
                while(total_messages < bf2_messages.length){
                    try {
                        if(bf2_messages[total_messages].summary != undefined && bf2_messages[total_messages].summary != null){
                            new_messages.push({
                                role: "assistant",
                                content: bf2_messages[total_messages].content.replaceAll("OOC: ", ""),
                                summary: bf2_messages[total_messages].summary
                            });
                        } else {
                            new_messages.push({
                                role: bf2_messages[total_messages].role,
                                content: bf2_messages[total_messages].role.toString().toLowerCase() != "assistant" ? bf2_messages[total_messages].content : bf2_messages[total_messages].content.replaceAll("OOC: ", "")
                            });
                        }
                    } catch (error) {
                        new_messages = new_messages;
                    }

                    total_messages++;
                }
            } else {
                new_messages = messages;
            }

            messages = new_messages;
            return res(messages);
        } catch (error) {
            return res([]);
        }
    });
}

async function sleep(n) {
    return new Promise(async (res, rej) => {
        try {
            n = Number(n);
            if(n > 0){
                setTimeout(function(){
                    return res("OK");
                }, n);
            } else {
                throw new Error("error");
            }
        } catch (error) {
            return res("OK");
        }
    });
}

async function getSys() {
    return new Promise(async (res, rej) => {
        let data = {};
        
        try {
            data = fs.readFileSync(__dirname + "/system.json", "utf-8");
            data = JSON.parse(data);
        } catch (error) {
            data = {};
        }

        return res(data);
    });
}

module.exports = {
    shortMessages, sleep, getSys
}