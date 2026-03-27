document.addEventListener("DOMContentLoaded", () => {
    const save_sys = document.getElementById("save_sys");
    const def = document.getElementById("def");
    const password = document.getElementById("password");
    const others_systems = document.getElementById("others");
    const add_sys = document.getElementById("add_sys");

    let ctr_p = false;

    let data_sys = null;
    try {
        if(typeof systs === "object"){
            data_sys = systs;
        } else {
            throw new Error("error");
        }
    } catch (error) {
        data_sys = null;
    }

    function generateRandomString(length) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            const index = Math.floor(Math.random() * characters.length);
            result += characters[index];
        }
        return result;
    }

    if(data_sys != null){
        def.value = data_sys.default;

        others_systems.querySelector("ul").innerHTML = "";

        try {
            let i = 0;
            while(i < data_sys.others.length){
                let ot_ = data_sys.others[i];
                try {
                    let el = document.createElement("li");
                    let id = generateRandomString(25);

                    el.setAttribute("class", "w-full shadow-md syss mt-2");
                    el.innerHTML = `<input id="${id}" type="checkbox" hidden />
                    <label for="${id}" class="w-full cursor-pointer"><span class="fa fa-angle-right"></span>${ot_.message === null ? "Unknown" : ot_.message}</label>
                    <ul class="group-list">
                        <hr class="p-0 m-0">
                        <div class="p-4">
                            <div class="w-full mb-3">
                                <label for="s_${id}" class="mb-1 text-sm">Sistema</label>
                                <textarea id="s_${id}" rows="6" style="max-height: 300px;" class="system block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-purple-400 focus:border-purple-600" placeholder="Escribe...">${ot_.system === null ? "" : ot_.system}</textarea>
                            </div>
                            <div class="w-full mb-3">
                                <label for="d_${id}" class="mb-1 text-sm">Descripción</label>
                                <input type="text" value="${ot_.description === null ? "Unknown" : ot_.description}" id="d_${id}" placeholder="Escribe..." class="description block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-purple-400 focus:border-purple-600">
                            </div>
                            <div class="w-full mb-3">
                                <label for="m_${id}" class="mb-1 text-sm">Mensaje inicial</label>
                                <textarea id="m_${id}" rows="6" style="max-height: 300px;" class="message_init block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-purple-400 focus:border-purple-600" placeholder="Escribe...">${ot_.message === null ? "" : ot_.message}</textarea>
                            </div>
                            <div class="flex flex-row-reverse c_b gap-2"></div>
                        </div>
                    </ul>`;

                    others_systems.querySelector("ul").prepend(el);

                    let bdel = document.createElement("button");
                    bdel.setAttribute("class", "inline-flex h-12 items-center justify-center rounded-md bg-purple-300 px-3 font-medium transition active:scale-110");
                    bdel.innerHTML = `<img src="/images/delete.png" alt="delete.png" style="width: 20px;" class="max-w-full h-auto">`;
                    bdel.addEventListener("click", () => {
                        let c_ = confirm("¿Estás seguro de que deseas eliminarlo?");
                        if(c_ === true){
                            el.remove();
                        }
                    });

                    let bopen = document.createElement("button");
                    bopen.setAttribute("class", "inline-flex h-12 items-center justify-center rounded-md bg-purple-300 px-3 font-medium transition active:scale-110");
                    bopen.innerHTML = `<img src="/images/link.png" alt="link.png" style="width: 20px;" class="max-w-full h-auto">`;
                    bopen.addEventListener("click", () => {
                        window.open("/chat?sys=" + encodeURIComponent(ot_.id));
                    });

                    el.querySelector(".c_b").appendChild(bdel);
                    el.querySelector(".c_b").appendChild(bopen);
                } catch (error) {
                    i = i;
                }

                i++;
            }
        } catch (error) {
            data_sys = data_sys;
        }
    }

    add_sys.addEventListener("click", () => {
        let el = document.createElement("li");
        let id = generateRandomString(25);

        el.setAttribute("class", "w-full shadow-md syss mt-2");
        el.innerHTML = `<input id="${id}" type="checkbox" hidden />
        <label for="${id}" class="w-full cursor-pointer"><span class="fa fa-angle-right"></span>${"Unknown"}</label>
        <ul class="group-list">
            <hr class="p-0 m-0">
            <div class="p-4">
                <div class="w-full mb-3">
                    <label for="s_${id}" class="mb-1 text-sm">Sistema</label>
                    <textarea id="s_${id}" rows="6" style="max-height: 300px;" class="system block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-purple-400 focus:border-purple-600" placeholder="Escribe..."></textarea>
                </div>
                <div class="w-full mb-3">
                    <label for="d_${id}" class="mb-1 text-sm">Descripción</label>
                    <input type="text" value="" placeholder="Escribe..." class="description block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-purple-400 focus:border-purple-600">
                </div>
                <div class="w-full mb-3">
                    <label for="m_${id}" class="mb-1 text-sm">Mensaje inicial</label>
                    <textarea id="m_${id}" rows="6" style="max-height: 300px;" class="message_init block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-purple-400 focus:border-purple-600" placeholder="Escribe..."></textarea>
                </div>
                <div class="flex flex-row-reverse c_b gap-2"></div>
            </div>
        </ul>`;

        others_systems.querySelector("ul").prepend(el);

        let bdel = document.createElement("button");
        bdel.setAttribute("class", "inline-flex h-12 items-center justify-center rounded-md bg-purple-300 px-3 font-medium transition active:scale-110");
        bdel.innerHTML = `<img src="/images/delete.png" alt="delete.png" style="width: 20px;" class="max-w-full h-auto">`;
        bdel.addEventListener("click", () => {
            let c_ = confirm("¿Estás seguro de que deseas eliminarlo?");
            if(c_ === true){
                el.remove();
            }
        });
        
        let bopen = document.createElement("button");
        bopen.setAttribute("class", "inline-flex h-12 items-center justify-center rounded-md bg-purple-300 px-3 font-medium transition active:scale-110");
        bopen.innerHTML = `<img src="/images/link.png" alt="link.png" style="width: 20px;" class="max-w-full h-auto">`;
        bopen.addEventListener("click", () => {
            window.open("/chat?sys=" + encodeURIComponent(ot_.id));
        });

        el.querySelector(".c_b").appendChild(bdel);
        el.querySelector(".c_b").appendChild(bopen);
    });

    save_sys.addEventListener("click", async () => {
        let request = null;

        if(password.value.toString().length <= 0){
            password.select();
            return;
        }

        if(ctr_p === true){
            return;
        }

        ctr_p = true;
        save_sys.innerHTML = `<svg aria-hidden="true" class="inline w-4 h-4 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
        </svg>`;

        let others_ = [];

        try {
            let i = 0;
            while(i < document.querySelectorAll("#others .syss").length){
                try {
                    let data = document.querySelectorAll("#others .syss")[i];

                    others_.push({
                        "message": data.querySelector(".message_init").value,
                        "description": data.querySelector(".description").value,
                        "system": data.querySelector(".system").value,
                        "id": generateRandomString(25)
                    });
                } catch (error) {
                    others_ = [];
                }
                i++;
            }
        } catch (error) {
            others_ = [];
        }

        try {
            request = await fetch("/chat/controls", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "password": password.value,
                    "default": def.value,
                    "others": others_
                })
            });

            if(request.status === 403){
                alert("Contraseña incorrecta, inténtalo de nuevo.");
                ctr_p = false;
                save_sys.innerHTML = `Guardar cambios`;
                return;
            }

            if(request.status != 200){
                throw new Error("error");
            }

            request = await request.json();
            alert("Los datos se han guardado exitosamente");
            ctr_p = false;
            save_sys.innerHTML = `Guardar cambios`;
        } catch (error) {
            alert("Ocurrió un error en el servidor, inténtalo de nuevo");
            ctr_p = false;
            save_sys.innerHTML = `Guardar cambios`;
        }
    });
});