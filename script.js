let text = ["Initializing Hacking",
"Reading your Files",
"Password files Detected",
"Sending all passwords and personal files to server",
"Cleaning up"];



let addText = (index) =>{
    let timeout = (Math.floor(Math.random() * (7 -1 +1)) +1)*1000;//2000
    return new Promise((resolve , reject) =>{
        let t = setTimeout(() => {
            let div = document.createElement("div");
            div.insertAdjacentHTML("beforeend",text[index]);
            document.body.append(div);

            let dots=0;
            let interval = setInterval(() => {
                div.textContent+=".";
                dots++;
                if (dots ===3 ){
                    clearInterval(interval);
                    resolve();
                }
            }, 700);
        }, timeout);
    });
};

let func = async () =>{
    for(let i = 0;i<=text.length-1;i++){
        await addText(i);
    };
};

func();


