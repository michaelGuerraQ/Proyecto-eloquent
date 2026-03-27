document.addEventListener("DOMContentLoaded", () => {
    const html = document.querySelector("html");
    const header_section = document.getElementById("header_section");

    document.addEventListener("scroll", () => {
        if(html.scrollTop < 200){
            if(header_section.classList.contains("shadow")){
                header_section.classList.remove("shadow");
            }
        } else {
            if(!header_section.classList.contains("shadow")){
                header_section.classList.add("shadow");
            }
        }
    });
});