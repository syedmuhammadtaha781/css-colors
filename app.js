var maincolor = document.querySelector(".main-color");
var color = document.getElementById("color-b");
var hex = document.getElementById("hex-code-b");
var rgb = document.getElementById("rgb-b");

maincolor.addEventListener("mouseover", ()=>{
    maincolor.style.backgroundColor = "#008000";
    color.textContent = "GREEN";
    hex.textContent = "#008000";
    rgb.textContent = "(0, 128, 0)";
    maincolor.addEventListener("mouseover", ()=>{
        maincolor.style.backgroundColor = "#FFC0CB";
        color.textContent = "PINK";
        hex.textContent = "#FFC0CB";
        rgb.textContent = "(255, 192, 203)";
        maincolor.addEventListener("mouseover", ()=>{
            maincolor.style.backgroundColor = "#00FFFF";
            color.textContent = "AQUA";
            hex.textContent = "#00FFFF";
            rgb.textContent = "(0 ,255 ,255)";
            maincolor.addEventListener("mouseover", ()=>{
                maincolor.style.backgroundColor = "#FF4500";
                color.textContent = "ORANGE-RED";
                hex.textContent = "#FF4500";
                rgb.textContent = "(255 ,69 ,0)";
                maincolor.addEventListener("mouseover", ()=>{
                    maincolor.style.backgroundColor = "#800080";
                    color.textContent = "PURPLE";
                    hex.textContent = "#800080";
                    rgb.textContent = "(128 ,0 ,128)";
                    maincolor.addEventListener("mouseover", ()=>{
                        maincolor.style.backgroundColor = "#FFFF00";
                        color.textContent = "YELLOW";
                        hex.textContent = "#FFFF00";
                        rgb.textContent = "(255 ,255 ,0)";
                        maincolor.addEventListener("mouseover", ()=>{
                            maincolor.style.backgroundColor = "#A52A2A";
                            color.textContent = "BROWN";
                            hex.textContent = "#A52A2A";
                            rgb.textContent = "(164 ,42 ,42)";
                            maincolor.addEventListener("mouseover", ()=>{
                                maincolor.style.backgroundColor = "#000000";
                                color.textContent = "BLACK";
                                hex.textContent = "#000000";
                                rgb.textContent = "(0 ,0 ,0)";
                                maincolor.addEventListener("mouseover", ()=>{
                                    maincolor.style.backgroundColor = "#7FFFD4";
                                    color.textContent = "AQUA-MARINE";
                                    hex.textContent = "#7FFFD4";
                                    rgb.textContent = "(127 ,255 ,212)";
                                    maincolor.addEventListener("mouseover", ()=>{
                                        maincolor.style.backgroundColor = "#DEB887";
                                        color.textContent = "BURLYWOOD";
                                        hex.textContent = "#DEB887";
                                        rgb.textContent = "(222 ,184 ,135)";
                                    })
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})
