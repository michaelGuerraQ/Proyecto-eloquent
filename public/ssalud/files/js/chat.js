document.addEventListener("DOMContentLoaded", () => {
    const txt_ms = document.getElementById("txt-ms");
    const messages_chat = document.getElementById("messages");
    const btn_send = document.getElementById("btn_send");
    const new_chat = document.getElementById("new_chat");

    let chatr = false;
    let system = null;
    let systems = null;
    let id_s = null;

    function getSystem(){
        try {
            if(localStorage.getItem("system") != null){
                return localStorage.getItem("system")
            } else {
                throw new Error("error");
            }
        } catch (error) {
            localStorage.removeItem("system");
            return null;
        }
    }

    function setSystem(data){
        try {
            localStorage.setItem("system", data);
        } catch (error) {
            localStorage.removeItem("system");
            return null;
        }
    }

    function removeSystem(){
        localStorage.removeItem("system");
    }

    try {
        if(id.toString().trim().length > 0){
            id_s = id.toString();
        } else {
            throw new Error("error");
        }
    } catch (error) {
        id_s = null;
    }

    try {
        let systs = document.querySelector(".sys_data_j").innerText;
        document.querySelector(".sys_data_j").remove();
        systs = JSON.parse(systs);
        if(typeof systs === "object"){
            systems = systs;
        } else {
            throw new Error("error");
        }
    } catch (error) {
        systems = null;
    }

    if(systems != null){
        if(getSystem() != null){
            system = getSystem();
        } else {
            try {
                system = systems.default;
                if(typeof system === "undefined"){
                    throw new Error("error");
                }
            } catch (error) {
                system = null;
            }
        }
    }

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

    function resetChat(){
        let h_ = getHistory();

        if(h_.length <= 0){
            messages_chat.innerHTML = "";
            let el = document.createElement("div");
            el.setAttribute("class", "w-full h-full flex items-center justify-center p-6 flex-col animate__animated animate__backInDown");
            el.setAttribute("style", "max-width: 1000px; margin: auto;");
            el.innerHTML = `<img src="/images/ssalud.png" alt="ssalud.png" style="width: 50px;" class="max-w-full h-auto mb-3">
            <h1 class="ccb text-xl mb-1">SSalud</h1>
            <p>Chatea con GPT a tu manera.</p>
            <div class="w-full mt-1 sys" style="max-width: 500px; margin-left: auto; margin-right: auto;"></div>`;

            let data_idf = null;

            try {
                let i = 0;
                while(i < systems.others.length){
                    let data = systems.others[i];
                    let el2 = document.createElement("button");
                    el2.setAttribute("class", "mt-2 w-full hover:text-white border border-purple-700 hover:bg-purple-800 focus:ring-4 focus:outline-none focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2");
                    el2.innerText = data.description;
                    el2.addEventListener("click", () => {
                        addMessage(true, data.message);
                        history.pushState(null, null, "/chat?sys=" + encodeURIComponent(data.id));
                        setSystem(data.system);
                        system = data.system;
                    });

                    if(id_s != null && id_s === data.id){
                        data_idf = data;
                    }

                    el.querySelector(".sys").appendChild(el2);
                    i++;
                }
            } catch (error) {
                el = el;
            }

            if(data_idf != null){
                addMessage(true, data_idf.message);
                history.pushState(null, null, "/chat?sys=" + encodeURIComponent(data_idf.id));
                setSystem(data_idf.system);
                system = data_idf.system;
            } else {
                messages_chat.appendChild(el);
            }
        }
    }

    try {
        autosize(txt_ms);
    } catch (error) {
        
    }

    function generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = (crypto.getRandomValues(new Uint8Array(1))[0] & 0x0f) | (c === 'x' ? 0 : 8);
            return r.toString(16);
        });
    }
    
    function getHistory(){
        try {
            let h_ = JSON.parse(localStorage.getItem("history"));
            
            if(h_ === null){
                throw new Error("error");
            }

            return h_;
        } catch (error) {
            localStorage.setItem("history", "[]");
            return [];
        }
    }
    
    function setHistory(history){
        try {
            let h_ = JSON.stringify(history);
            if(Array.isArray(history)){
                localStorage.setItem("history", h_);
            } else {
                throw new Error("error");
            }
        } catch (error) {
            localStorage.setItem("history", "[]");
        }
    }

    function addMessage(assistant = false, message = null){
        if(message === undefined || message === null){
            return;
        }
    
        let id = generateUUID();
        let el = document.createElement("div");
        let date = new Date();
    
        if(typeof date === "undefined"){
            date = new Date();
        }

        let th_ = getHistory();
        if(th_.length <= 0){
            messages_chat.innerHTML = "";
        }
    
        let text_ = null;
        if(assistant === true){
            try {
                text_ = marked.parse(message);
            } catch (error) {
                text_ = message;
            }
    
            el.setAttribute("class", "w-full bg-white group");
            el.setAttribute("style", "z-index: 0 !important;");
            el.innerHTML = `<div style="max-width: 1000px;" class="m-auto p-6">
                <div class="w-full flex flex-row items-center relative z-10">
                    <img src="/images/ssalud.png" style="width: 30px;" class="h-auto max-w-full">
                    <div class="grow pl-4">
                        <h5 class="ccb">SSalud</h5>
                        <p class="text-xs opacity-70">${date.getHours() + ":" + date.getMinutes() + " " + (date.getHours() < 12 ? "a.m." : "p.m.")}</p>
                    </div>
                    <div class="hidden group-hover:block relative menu">
                    </div>
                </div>
                <div class="mt-3 message relative z-0">
                </div>
            </div>`;
        } else {
            text_ = "<p>" + message + "</p>";
    
            el.setAttribute("class", "w-full group");
            el.innerHTML = `<div style="max-width: 1000px;" class="m-auto p-6">
                <div class="w-full flex flex-row items-center relative z-10">
                    <img src="/images/user.png" style="width: 30px;" class="h-auto max-w-full">
                    <div class="grow pl-4">
                        <h5 class="ccb">Usuario</h5>
                        <p class="text-xs opacity-70">${date.getHours() + ":" + date.getMinutes() + " " + (date.getHours() < 12 ? "a.m." : "p.m.")}</p>
                    </div>
                    <div class="hidden group-hover:block relative menu">
                    </div>
                </div>
                <div class="mt-3 message relative z-0">
                </div>
            </div>`;
        }
    
        let art = document.createElement("article");
        art.setAttribute("class", "markdown-body w-full ed_t");
        if(assistant != true){
            art.setAttribute("style", "background: none !important;");
        }
        art.innerHTML = text_;
        el.querySelector(".message").appendChild(art);
    
        let bmenu = document.createElement("button");
        bmenu.setAttribute("class", "inline-flex h-auto items-center justify-center rounded-md px-2 font-medium text-neutral-50 transition active:scale-110 bpur");
        bmenu.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="oklch(0.627 0.265 303.9)"" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        </svg>`;
        el.querySelector(".menu").appendChild(bmenu);
    
        let mmenu = document.createElement("div");
        mmenu.setAttribute("class", "hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 right-0");
        mmenu.innerHTML = `<ul class="py-2 text-sm text-gray-700"></ul>`;
    
        let bedit = document.createElement("li");
        bedit.innerHTML = `<a href="javascript: ;" class="block px-4 py-2 hover:bg-gray-100 ccbb">Editar</a>`;
    
        bedit.querySelector("a").addEventListener("click", () => {
            let history = getHistory();
            let i = 0;
            let f_ = false;
    
            while(i < history.length){
                try {
                    let data = history[i];
                    if(data["id"] === id){
                        let edit_m = el.querySelector(".message > .edit_med");
                        let edit_t = el.querySelector(".message > .ed_t");
    
                        if(edit_m.classList.contains("hidden")){
                            edit_m.classList.remove("hidden");
                        }
    
                        edit_t.setAttribute("contenteditable", "true");
    
                        edit_t.innerText = data.content;
                        if(!edit_t.classList.contains("shadow-xl")){
                            edit_t.classList.add("shadow-xl");
                        }
                        
                        if(!edit_t.classList.contains("p-3")){
                            edit_t.classList.add("p-3");
                        }
    
                        if(!edit_t.classList.contains("mb-2")){
                            edit_t.classList.add("mb-2");
                        }
    
                        if(!edit_t.classList.contains("txt-edit")){
                            edit_t.classList.add("txt-edit");
                        }
    
                        f_ = true;
                    } else {
                        throw new Error("error");
                    }
                } catch (error) {
                    i = i;
                }
                i++;
            }
    
            if(f_ === false){
                alert("Mensaje no encontrado o inexistente, intenta con otro");
            }
        });
    
        let bdel = document.createElement("li");
        bdel.innerHTML = `<a href="javascript: ;" class="block px-4 py-2 hover:bg-gray-100 ccbb">Eliminar</a>`;
        bdel.addEventListener("click", () => {
            try {
                let altr = confirm("¿Estás seguro de que deseas eliminar este mensaje?");
                if(altr === true){
                    let history = getHistory();
                    let i = 0;
                    let f_ = false;
        
                    while(i < history.length){
                        try {
                            let data = history[i];
                            if(data["id"] === id){
                                let mess_m = el;
                                mess_m.remove();
        
                                history.splice(i, 1);
                                setHistory(history);
                                f_ = true;
                                resetChat();
                            } else {
                                throw new Error("error");
                            }
                        } catch (error) {
                            i = i;
                        }
        
                        i++;
                    }
        
                    if(f_ === false){
                        throw new Error("error");
                    }
                }
            } catch (error) {
                alert("Mensaje no encontrado o inexistente, intenta con otro");
            }
        });
    
        mmenu.querySelector("ul").appendChild(bedit);
        mmenu.querySelector("ul").appendChild(bdel);
        el.querySelector(".menu").appendChild(mmenu);
    
        let mopt = document.createElement("div");
        mopt.setAttribute("class", "edit_med flex flex-row-reverse gap-2 hidden");
        
        let opedit = document.createElement("button");
        opedit.setAttribute("class", "relative overflow-hidden rounded-md px-2 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 bpur");
        opedit.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="oklch(0.627 0.265 303.9)" stroke-width="1.5" stroke="oklch(0.627 0.265 303.9)" class="size-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
        </svg>`;
        opedit.addEventListener("click", () => {
            let history = getHistory();
            let i = 0;
            let f_ = false;
        
            while(i < history.length){
                try {
                    let data = history[i];
                    if(data["id"] === id){
                        let edit_m = el.querySelector(".message > .edit_med");
                        let edit_t = el.querySelector(".message > .ed_t");
        
                        if(!edit_m.classList.contains("hidden")){
                            edit_m.classList.add("hidden");
                        }
        
                        history[i].content = edit_t.innerText;
                        setHistory(history);
        
                        try {
                            edit_t.innerHTML = marked.parse(edit_t.innerHTML);
                        } catch (error) {
                            edit_t.innerHTML = edit_t.innerHTML;
                        }
        
                        edit_t.removeAttribute("contenteditable");
        
                        if(edit_t.classList.contains("shadow-xl")){
                            edit_t.classList.remove("shadow-xl")
                        }
                        
                        if(edit_t.classList.contains("p-3")){
                            edit_t.classList.remove("p-3");
                        }
        
                        if(edit_t.classList.contains("mb-2")){
                            edit_t.classList.remove("mb-2");
                        }
        
                        if(edit_t.classList.contains("txt-edit")){
                            edit_t.classList.remove("txt-edit");
                        }
        
                        f_ = true;
                    } else {
                        throw new Error("error");
                    }
                } catch (error) {
                    i = i;
                }
                i++;
            }
        
            if(f_ === false){
                alert("Mensaje no encontrado o inexistente, intenta con otro");
            }
        });
    
        let opcancel = document.createElement("button");
        opcancel.setAttribute("class", "relative overflow-hidden rounded-md px-2 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 bpur");
        opcancel.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="oklch(0.627 0.265 303.9)" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>`;
        opcancel.addEventListener("click", () => {
            let history = getHistory();
            let i = 0;
            let f_ = false;
    
            while(i < history.length){
                try {
                    let data = history[i];
                    if(data["id"] === id){
                        let edit_m = el.querySelector(".message > .edit_med");
                        let edit_t = el.querySelector(".message > .ed_t");
    
                        if(!edit_m.classList.contains("hidden")){
                            edit_m.classList.add("hidden");
                        }
    
                        try {
                            edit_t.innerHTML = marked.parse(data.content);
                        } catch (error) {
                            edit_t.innerHTML = data.content;
                        }
    
                        edit_t.removeAttribute("contenteditable");
    
                        if(edit_t.classList.contains("shadow-xl")){
                            edit_t.classList.remove("shadow-xl")
                        }
                        
                        if(edit_t.classList.contains("p-3")){
                            edit_t.classList.remove("p-3");
                        }
    
                        if(edit_t.classList.contains("mb-2")){
                            edit_t.classList.remove("mb-2");
                        }
    
                        if(edit_t.classList.contains("txt-edit")){
                            edit_t.classList.remove("txt-edit");
                        }
    
                        f_ = true;
                    } else {
                        throw new Error("error");
                    }
                } catch (error) {
                    i = i;
                }
    
                i++;
            }
    
            if(f_ === false){
                alert("Mensaje no encontrado o inexistente, intenta con otro");
            }
        });
    
        mopt.appendChild(opedit);
        mopt.appendChild(opcancel);
        el.querySelector(".message").appendChild(mopt);
    
        const $targetEl = mmenu;
        const $triggerEl = bmenu;
    
        const options = {
            placement: 'bottom',
            triggerType: 'click',
            offsetSkidding: 0,
            offsetDistance: 10,
            delay: 300,
            ignoreClickOutsideClass: false
        };
    
        const instanceOptions = {
            id: 'C' + Math.random(),
            override: true
        };
    
        const dropdown = new Dropdown($targetEl, $triggerEl, options, instanceOptions);
        messages_chat.appendChild(el);
        
        let h_ = getHistory();
        h_.push({
            id: id,
            role: assistant === true ? "assistant" : "user",
            date: date,
            content: message
        });
        setHistory(h_);

        setTimeout(function(){
            let htm = document.querySelector("html");
            if((htm.getBoundingClientRect().height + htm.scrollTop) > (htm.scrollHeight - 200)){
                htm.scrollTop = htm.scrollHeight;
            }
        }, 50);
    }

    function loadChat(){
        let chat_ = getHistory();
        let c = 0;

        if(chat_.length > 0){
            messages_chat.innerHTML = "";
        }

        let ft_ = false;

        while(c < chat_.length){
            try {
                let data_ms = chat_[c];
                let id = data_ms.id;
                let el = document.createElement("div");
                let date = data_ms.date;

                if(typeof date === "undefined"){
                    date = new Date();
                } else {
                    date = new Date(date);
                }

                let text_ = null;
                if(data_ms.role === "assistant"){
                    try {
                        text_ = marked.parse(data_ms.content);
                    } catch (error) {
                        text_ = data_ms.content;
                    }

                    el.setAttribute("class", "w-full group bg-white");
                    el.innerHTML = `<div style="max-width: 1000px;" class="m-auto p-6">
                        <div class="w-full flex flex-row items-center relative z-10">
                            <img src="/images/ssalud.png" style="width: 30px;" class="h-auto max-w-full">
                            <div class="grow pl-4">
                                <h5 class="ccb">SSalud</h5>
                                <p class="text-xs opacity-70">${date.getHours() + ":" + date.getMinutes() + " " + (date.getHours() < 12 ? "a.m." : "p.m.")}</p>
                            </div>
                            <div class="hidden group-hover:block relative menu">
                            </div>
                        </div>
                        <div class="mt-3 message relative z-0">
                        </div>
                    </div>`;
                } else {
                    text_ = "<p>" + data_ms.content + "</p>";

                    el.setAttribute("class", "w-full group");
                    el.innerHTML = `<div style="max-width: 1000px;" class="m-auto p-6">
                        <div class="w-full flex flex-row items-center relative z-10">
                            <img src="/images/user.png" style="width: 30px;" class="h-auto max-w-full">
                            <div class="grow pl-4">
                                <h5 class="ccb">Usuario</h5>
                                <p class="text-xs opacity-70">${date.getHours() + ":" + date.getMinutes() + " " + (date.getHours() < 12 ? "a.m." : "p.m.")}</p>
                            </div>
                            <div class="hidden group-hover:block relative menu">
                            </div>
                        </div>
                        <div class="mt-3 message relative z-0">
                        </div>
                    </div>`;
                }

                let art = document.createElement("article");
                art.setAttribute("class", "markdown-body w-full ed_t");
                if(data_ms.role != "assistant"){
                    art.setAttribute("style", "background: none !important;");
                }
                art.innerHTML = text_;
                el.querySelector(".message").appendChild(art);

                let bmenu = document.createElement("button");
                bmenu.setAttribute("class", "inline-flex h-auto items-center justify-center rounded-md px-2 font-medium text-neutral-50 transition active:scale-110 bpur");
                bmenu.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="oklch(0.627 0.265 303.9)"" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                </svg>`;
                el.querySelector(".menu").appendChild(bmenu);

                let mmenu = document.createElement("div");
                mmenu.setAttribute("class", "hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 right-0");
                mmenu.innerHTML = `<ul class="py-2 text-sm text-gray-700"></ul>`;

                let bedit = document.createElement("li");
                bedit.innerHTML = `<a href="javascript: ;" class="block px-4 py-2 hover:bg-gray-100 ccbb">Editar</a>`;

                bedit.querySelector("a").addEventListener("click", () => {
                    let history = getHistory();
                    let i = 0;
                    let f_ = false;

                    while(i < history.length){
                        try {
                            let data = history[i];
                            if(data["id"] === id){
                                let edit_m = el.querySelector(".message > .edit_med");
                                let edit_t = el.querySelector(".message > .ed_t");

                                if(edit_m.classList.contains("hidden")){
                                    edit_m.classList.remove("hidden");
                                }

                                edit_t.setAttribute("contenteditable", "true");

                                edit_t.innerText = data.content;
                                if(!edit_t.classList.contains("shadow-xl")){
                                    edit_t.classList.add("shadow-xl");
                                }
                                
                                if(!edit_t.classList.contains("p-3")){
                                    edit_t.classList.add("p-3");
                                }

                                if(!edit_t.classList.contains("mb-2")){
                                    edit_t.classList.add("mb-2");
                                }

                                if(!edit_t.classList.contains("txt-edit")){
                                    edit_t.classList.add("txt-edit");
                                }

                                f_ = true;
                            } else {
                                throw new Error("error");
                            }
                        } catch (error) {
                            i = i;
                        }
                        i++;
                    }

                    if(f_ === false){
                        alert("Mensaje no encontrado o inexistente, intenta con otro");
                    }
                });

                let bdel = document.createElement("li");
                bdel.innerHTML = `<a href="javascript: ;" class="block px-4 py-2 hover:bg-gray-100 ccbb">Eliminar</a>`;
                bdel.addEventListener("click", () => {
                    try {
                        let altr = confirm("¿Estás seguro de que deseas eliminar este mensaje?");
                        if(altr === true){
                            let history = getHistory();
                            let i = 0;
                            let f_ = false;
                
                            while(i < history.length){
                                try {
                                    let data = history[i];
                                    if(data["id"] === id){
                                        let mess_m = el;
                                        mess_m.remove();
                
                                        history.splice(i, 1);
                                        setHistory(history);
                                        f_ = true;
                                        resetChat();
                                    } else {
                                        throw new Error("error");
                                    }
                                } catch (error) {
                                    i = i;
                                }
                
                                i++;
                            }
                
                            if(f_ === false){
                                throw new Error("error");
                            }
                        }
                    } catch (error) {
                        alert("Mensaje no encontrado o inexistente, intenta con otro");
                    }
                });

                mmenu.querySelector("ul").appendChild(bedit);
                mmenu.querySelector("ul").appendChild(bdel);
                el.querySelector(".menu").appendChild(mmenu);

                let mopt = document.createElement("div");
                mopt.setAttribute("class", "edit_med flex flex-row-reverse gap-2 hidden");
                
                let opedit = document.createElement("button");
                opedit.setAttribute("class", "relative overflow-hidden rounded-md px-2 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 bpur");
                opedit.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="oklch(0.627 0.265 303.9)" stroke-width="1.5" stroke="oklch(0.627 0.265 303.9)" class="size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                </svg>`;
                opedit.addEventListener("click", () => {
                    let history = getHistory();
                    let i = 0;
                    let f_ = false;
                
                    while(i < history.length){
                        try {
                            let data = history[i];
                            if(data["id"] === id){
                                let edit_m = el.querySelector(".message > .edit_med");
                                let edit_t = el.querySelector(".message > .ed_t");
                
                                if(!edit_m.classList.contains("hidden")){
                                    edit_m.classList.add("hidden");
                                }
                
                                history[i].content = edit_t.innerText;
                                setHistory(history);
                
                                try {
                                    edit_t.innerHTML = marked.parse(edit_t.innerHTML);
                                } catch (error) {
                                    edit_t.innerHTML = edit_t.innerHTML;
                                }
                
                                edit_t.removeAttribute("contenteditable");
                
                                if(edit_t.classList.contains("shadow-xl")){
                                    edit_t.classList.remove("shadow-xl")
                                }
                                
                                if(edit_t.classList.contains("p-3")){
                                    edit_t.classList.remove("p-3");
                                }
                
                                if(edit_t.classList.contains("mb-2")){
                                    edit_t.classList.remove("mb-2");
                                }
                
                                if(edit_t.classList.contains("txt-edit")){
                                    edit_t.classList.remove("txt-edit");
                                }
                
                                f_ = true;
                            } else {
                                throw new Error("error");
                            }
                        } catch (error) {
                            i = i;
                        }
                        i++;
                    }
                
                    if(f_ === false){
                        alert("Mensaje no encontrado o inexistente, intenta con otro");
                    }
                });

                let opcancel = document.createElement("button");
                opcancel.setAttribute("class", "relative overflow-hidden rounded-md px-2 py-2.5 text-white transition-all duration-300 [transition-timing-function:cubic-bezier(0.175,0.885,0.32,1.275)] active:-translate-y-1 active:scale-x-90 active:scale-y-110 bpur");
                opcancel.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" stroke="oklch(0.627 0.265 303.9)" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>`;
                opcancel.addEventListener("click", () => {
                    let history = getHistory();
                    let i = 0;
                    let f_ = false;

                    while(i < history.length){
                        try {
                            let data = history[i];
                            if(data["id"] === id){
                                let edit_m = el.querySelector(".message > .edit_med");
                                let edit_t = el.querySelector(".message > .ed_t");

                                if(!edit_m.classList.contains("hidden")){
                                    edit_m.classList.add("hidden");
                                }

                                try {
                                    edit_t.innerHTML = marked.parse(data.content);
                                } catch (error) {
                                    edit_t.innerHTML = data.content;
                                }

                                edit_t.removeAttribute("contenteditable");

                                if(edit_t.classList.contains("shadow-xl")){
                                    edit_t.classList.remove("shadow-xl")
                                }
                                
                                if(edit_t.classList.contains("p-3")){
                                    edit_t.classList.remove("p-3");
                                }

                                if(edit_t.classList.contains("mb-2")){
                                    edit_t.classList.remove("mb-2");
                                }

                                if(edit_t.classList.contains("txt-edit")){
                                    edit_t.classList.remove("txt-edit");
                                }

                                f_ = true;
                            } else {
                                throw new Error("error");
                            }
                        } catch (error) {
                            i = i;
                        }

                        i++;
                    }

                    if(f_ === false){
                        alert("Mensaje no encontrado o inexistente, intenta con otro");
                    }
                });

                mopt.appendChild(opedit);
                mopt.appendChild(opcancel);
                el.querySelector(".message").appendChild(mopt);

                const $targetEl = mmenu;
                const $triggerEl = bmenu;

                const options = {
                    placement: 'bottom',
                    triggerType: 'click',
                    offsetSkidding: 0,
                    offsetDistance: 10,
                    delay: 300,
                    ignoreClickOutsideClass: false
                };

                const instanceOptions = {
                    id: 'C' + Math.random(),
                    override: true
                };

                const dropdown = new Dropdown($targetEl, $triggerEl, options, instanceOptions);
                messages_chat.appendChild(el);
                ft_ = true;
            } catch (error) {
                c = c;
            }

            c++;
        }

        if(ft_ === false){
            resetChat();
        }

        setTimeout(function(){
            let htm = document.querySelector("html");
            if((htm.getBoundingClientRect().height + htm.scrollTop) > (htm.scrollHeight - 100)){
                htm.scrollTop = htm.scrollHeight;
            }
        }, 10);
    }

    loadChat();

    async function sendMessage(){
        let message = txt_ms.value;
        let request = null;
        chatr = true;
        txt_ms.value = "";
        let m_ = getHistory();

        if(m_.length <= 0){
            messages_chat.innerHTML = "";
        }

        try {
            txt_ms.style.height = "0px";
            let evt = document.createEvent('Event');
            evt.initEvent('autosize:destroy', true, false);
            txt_ms.dispatchEvent(evt);
            autosize(txt_ms);

            addMessage(false, message);
        } catch (error) {
            addMessage(false, message);
        }

        let h_ = getHistory();
        h_ = await shortMessages(h_, 30);

        try {
            btn_send.innerHTML = `<svg aria-hidden="true" class="inline w-4 h-4 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
            </svg>`;

            request = await fetch("/chat", {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({
                    "messages": h_,
                    "system": system
                })
            });

            if(request.status != 200){
                throw new Error("error");
            }

            request = await request.json();
            //request = request.slice(request.indexOf("{"));
            addMessage(true, request.gpt);
            chatr = false;
            btn_send.innerHTML = `<svg class="w-6 h-6 rotate-45" fill="oklch(0.627 0.265 303.9)" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>`;
        } catch (error) {
            chatr = false;
            btn_send.innerHTML = `<svg class="w-6 h-6 rotate-45" fill="oklch(0.627 0.265 303.9)" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>`;
            alert("Ocurrió un error en el servidor, inténtalo de nuevo");
        }
    }

    let bf_k = false;
    txt_ms.addEventListener("keydown", (ev) => {
        ev = ev.key.toString().toLowerCase();
        if(chatr === true){
            return;
        }

        if(ev === "shift"){
            bf_k = true;
        }
        
        if(ev === "enter"){
            if(txt_ms.value.toString().trim().length <= 0){
                return;
            }

            if(bf_k === true){
                return;
            }

            sendMessage();
            event.preventDefault();
        }
    });

    txt_ms.addEventListener("keyup", (ev) => {
        ev = ev.key.toString().toLowerCase();
        if(ev === "shift"){
            bf_k = false;
        }
    });

    btn_send.addEventListener("click", () => {
        if(chatr === true){
            return;
        }

        if(txt_ms.value.toString().trim().length <= 0){
            return;
        }

        sendMessage();
    });

    new_chat.addEventListener("click", () => {
        let c_ = confirm("¿Estás seguro de que deseas eliminar los mensajes del chat?");
        if(c_ === true){
            id_s = null;
            removeSystem();
            localStorage.setItem("history", "[]");
            history.pushState(null, null, "/chat");
            resetChat();
        }
    });
});