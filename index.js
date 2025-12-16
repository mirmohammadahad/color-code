let btn1 = document.getElementById("myButton");
let btn2 = document.getElementById("myButton2");
let copyDiv = document.querySelector(".copyCode");
let color1="#000";
let color2="#fff";

const hexValues = () => {
    let myHexValues = "0123456789abcdef";
    let colors = "#";

    for (let i = 0; i < 6; i++) {
        colors += myHexValues[Math.floor(Math.random() * 16)];
    }
    return colors;
};

const handleButton1 = () => {
   color1 = hexValues();  
    color2 = hexValues();

    document.body.style.backgroundImage =
        `linear-gradient(to right, ${color1}, ${color2})`;
    copyDiv.innerHTML=`background-image:linear-gradient(to right,${color1}, ${color2})` 
        btn1.textContent = `${color1}`;
   

    console.log(color1, color2);
};

const handleButton2 = () => {
    color1 = hexValues();  
    color2 = hexValues();
    document.body.style.backgroundImage =
        `linear-gradient(to right, ${color1}, ${color2})`;
         copyDiv.innerHTML=`background-image:linear-gradient(to right,${color1}, ${color2})` 
             
    btn2.textContent = `${color2}`;   
        console.log(color1, color2);
};

btn1.addEventListener("click", handleButton1);
btn2.addEventListener("click", handleButton2);
// Right click এ color1 copy
btn1.addEventListener("contextmenu", (e) => {
    e.preventDefault(); // Default right-click menu বন্ধ করে
    navigator.clipboard.writeText(color1)
        .then(() => alert("Color copied: " + color1))
        .catch(err => alert("Failed to copy!"));
});

// Right click এ color2 copy
btn2.addEventListener("contextmenu", (e) => {
    e.preventDefault(); // Default right-click menu বন্ধ করে
    navigator.clipboard.writeText(color2)
        .then(() => alert("Color copied: " + color2))
        .catch(err => alert("Failed to copy!"));
});









