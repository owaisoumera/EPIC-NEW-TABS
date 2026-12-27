const check = document.querySelectorAll('.check');
const rad = document.querySelectorAll('.style');
var root = document.querySelector(':root');
console.log("%c Extension made by Owaiso :)", 'background: linear-gradient(45deg, rgba(255,0,0,1) 0%, rgba(255,151,0,1) 16%, rgba(255,254,0,1) 32%, rgba(80,255,0,1) 43%, rgba(0,255,160,1) 50%, rgba(0,255,246,1) 57%, rgba(0,179,255,1) 65%, rgba(14,0,255,1) 77%, rgba(139,0,255,1) 85%, rgba(255,0,247,1) 91%, rgba(255,0,0,1) 96%);background-clip: text;-webkit-background-clip: text;color: transparent;font-size:32px;font-weight:bolder;');

//chrome.storage.local.clear(function() {var error = chrome.runtime.lastError;if (error) {console.error(error);}});chrome.storage.sync.clear();
//made by owaiso
function configurlids(){
    let buttonshere = document.getElementById("buttonshere").firstElementChild;
    let step = buttonshere;
    for(var i=0; i<buttonshere.parentElement.childElementCount-1; i++){
        step.firstElementChild.name = `a${i}`;

        step = step.nextElementSibling
    }

}
function checkcheck(){
    for(var i=0; i<check.length; i++)
        if(check[i].checked)
            return false;
    return true;
}

check.forEach(el => el.addEventListener('input', event => {

if(checkcheck()){
event.currentTarget.checked = true;
}
let keything = event.target.id;
let val = event.currentTarget.checked;
let dict = {};
    dict[keything] = val;
chrome.storage.local.set(dict).then(() => {
});

}));
function setcheck(){
    let dictthing;
    chrome.storage.local.get(["neon","checker","water","ghost","laser","box","dots","hex"], (result) => {
       dictthing=result;
check.forEach(event => {
    event.checked = false;
    if (dictthing[event.id]){
        event.checked = true;

    }

});
     });
    chrome.storage.local.get(["style"], (result) => {
        let count = 0;
        rad.forEach(event => {
    event.checked = false;
    if (result["style"]==count){
        event.checked = true;

    }
//made by owaiso


        count++;
});

});

}


setcheck();

if (document.querySelector('input[name="style"]')) {
  document.querySelectorAll('input[name="style"]').forEach((elem) => {
    elem.addEventListener("change", function(event) {
      var item = event.target.value;
      chrome.storage.local.set({"style":item}).then(() => {
});
    });
  });
}


if (document.querySelector('input[name="hue"]')) {
  document.querySelectorAll('input[name="hue"]').forEach((elem) => {
    elem.addEventListener("change", function(event) {
      var item = event.target.value;
        root.style.setProperty('--col', item/100*360+"deg");
      chrome.storage.local.set({"hue":item/100*360+"deg"}).then(() => {
});
    });
  });
}
if (document.querySelector('input[name="sat"]')) {
  document.querySelectorAll('input[name="sat"]').forEach((elem) => {
    elem.addEventListener("change", function(event) {
      var item = event.target.value;
        root.style.setProperty('--sat', item/2+50+"%");

      chrome.storage.local.set({"sat":item/2+50+"%"}).then(() => {
});
    });
  });
}
//made by owaiso

function updateshort(){

if (document.querySelector('.info')) {
let counter = 1;
  document.querySelectorAll('.info').forEach((elem) => {
    elem.addEventListener("click", function(event) {

        let urls = prompt("Please enter a new URL:");
        if (!(urls === null || urls === undefined) ) {
            const input = urls;
            try {
                let urla = new URL(input);

                fetch(urla, {mode: 'no-cors'}).then(r => {

                    document.styleSheets[0].insertRule(`a${elem.parentElement.previousElementSibling.id}::after { background-image:  url(https://s2.googleusercontent.com/s2/favicons?sz=128&domain=${new URL(input).hostname}); }`, document.styleSheets[0].cssRules.length);

                    chrome.storage.local.get(["urls", "hrefs"], (result) => {

                        if (result["urls"][0] === undefined) {
                            alert("ERROR A1023 BFG");
                        } else {
                            let list = result["urls"];
                            list.splice(elem.parentElement.previousElementSibling.id.slice(1), 1, new URL(input).hostname);
                            let listb = result["hrefs"];
                            listb.splice(elem.parentElement.previousElementSibling.id.slice(1), 1, new URL(input).href.toString());
                            chrome.storage.local.set({"urls": list}).then(() => {});
                            chrome.storage.local.set({"hrefs": listb}).then(() => {});
                            window.location.reload();
                    }
                    });
                }).catch(e => {
                        alert("Invalid URL");
                    });

            } catch (error) {

                const newUrl = new URL(`https://${input}`);

                // Remove any leading "www." if present


                newUrl.hostname = newUrl.hostname.replace(/^www\./, "");
                fetch(newUrl, {mode: 'no-cors'}).then(r => {
       setTimeout(() => {throw new Error()}, 1500);



                const styleSheet = document.styleSheets[0];

                    document.styleSheets[0].insertRule(`#a${elem.parentElement.previousElementSibling.id}::after { background-image:  url(https://s2.googleusercontent.com/s2/favicons?sz=128&domain=${newUrl.hostname}); }`, document.styleSheets[0].cssRules.length);
                chrome.storage.local.get(["urls","hrefs"], (result) => {


                    if (result["urls"][0]===undefined){
                    alert("ERROR A1024 BFG");
                    }
                    else{
                        let list = result["urls"];

                        list.splice(elem.parentElement.previousElementSibling.id.slice(1), 1, newUrl.hostname.toString());
                        let listb = result["hrefs"];

                        listb.splice(elem.parentElement.previousElementSibling.id.slice(1), 1, newUrl.href.toString());

                        chrome.storage.local.set({"urls":list}).then(() => {});
                        chrome.storage.local.set({"hrefs":listb}).then(() => {});
                        window.location.reload();


                    }
                })



            })                    .catch(e => {
                        alert("Invalid URL");
                    });
            }



        }
})

        counter++;
})
}

if (document.querySelector('.trash')) {

let counter = 1;
  document.querySelectorAll('.trash').forEach((elem) => {
    elem.addEventListener("click", function(event) {
    if (confirm("Are you sure you want to delete this shortcut?")){

        elem.parentElement.parentElement.remove();
        chrome.storage.local.get(["urls","hrefs"], (result) => {
            if (result["urls"]===undefined){
                    alert("ERROR B2024 QRS");
                    }
                    else{
                        let list = result["urls"];
                        list.splice(elem.parentElement.previousElementSibling.id.slice(1), 1);
                        let listb = result["hrefs"];
                        listb.splice(elem.parentElement.previousElementSibling.id.slice(1), 1);
                        chrome.storage.local.set({"urls":list}).then(() => {});
                        chrome.storage.local.set({"hrefs":listb}).then(() => {});
                        if (document.getElementById("buttonshere").childElementCount<6){
                        document.getElementById("add").style.visibility='visible';
                        document.getElementById("add").style.position='relative';

    }
                    }
                    window.location.reload()

                });
    }

})//made by owaiso


        counter++;
})
}

}
function addshortfunc(){
                    document.getElementById("buttonshere").innerHTML += `
      <div class="shortss"><button class="short" id="a${document.getElementById("buttonshere").childElementCount}"></button><div class="bset"><button class="info">&#10998;</button><button class="trash">X</button></div></div>
`;
                    configurlids();
                if (document.getElementById("buttonshere").childElementCount>5){
                    document.getElementById("add").style.visibility='hidden';
        document.getElementById("add").style.position='fixed';

                }
    window.location.reload()

                updateshort();

}
function addshortfuncfull(newUrl){
                        addshortfunc();

                        document.styleSheets[0].insertRule(`#${document.getElementById("buttonshere").lastElementChild.firstElementChild.id}::after { background-image:  url(https://s2.googleusercontent.com/s2/favicons?sz=128&domain=${newUrl.href}); }`, document.styleSheets[0].cssRules.length);

                        chrome.storage.local.get(["urls","hrefs"], (result) => {


                            if (result["urls"]===undefined){
                        chrome.storage.local.set({"urls":[newUrl.hostname]}).then(() => {});chrome.storage.local.set({"hrefs":[newUrl.href.toString()]}).then(() => {});
                            }
                            else{
                                let listb = result["hrefs"];

                                let list = result["urls"];
                                list.push(newUrl.hostname)
                                listb.push(newUrl.href.toString())
                                chrome.storage.local.set({"urls":list}).then(() => {});chrome.storage.local.set({"hrefs":listb}).then(() => {


                                });
                            }
    })//made by owaiso

}
function addshort(){

    document.getElementById("add").addEventListener("click", function(event) {
                    let urls =  prompt("Please enter a URL:");
        if (!(urls === null || urls === undefined) ) {
            const input = urls;
            try {
                let urla = new URL(input);
                                fetch(urla, {mode: 'no-cors'}).then(r => {
addshortfuncfull(urla);
                                })
                    .catch(e => {

                        alert("Invalid URL")    ;
                    });
            } catch (error) {

                const newUrl = new URL(`https://${input}`);

                // Remove any leading "www." if present

                newUrl.hostname = newUrl.hostname.replace(/^www\./, "");
                const styleSheet = document.styleSheets[0];
                fetch(newUrl, {mode: 'no-cors'}).then(r => {
addshortfuncfull(newUrl);})
                    .catch(e => {
                        alert("Invalid URL");
                    });

            }

        }


//made by owaiso


    })
}
chrome.storage.local.get(["urls","hrefs"], (result) => {

    for (let i = 0; i < result["urls"].length; i++) {
        document.getElementById("buttonshere").innerHTML += `<div class="shortss"><button class="short" id="a${i}"></button><div class="bset"><button class="info">&#10998;</button><button class="trash">X</button></div></div>`;
        document.styleSheets[0].insertRule(`#a${i}::after { background-image: url(https://s2.googleusercontent.com/s2/favicons?sz=128&domain=${result["hrefs"][i]}); }`, document.styleSheets[0].cssRules.length);

    }
    if (document.getElementById("buttonshere").childElementCount>5){
        document.getElementById("add").style.visibility='hidden';
        document.getElementById("add").style.position='fixed';

    }

    updateshort()
});
addshort();
chrome.storage.local.get(["hue","sat"], (result) => {
    document.querySelector('input[name="hue"]').value = result["hue"].substring(0, result["hue"].length-3)/360*100;
    document.querySelector('input[name="sat"]').value = result["sat"].substring(0, result["sat"].length-1)*2-100;
    root.style.setProperty('--col', result["hue"]);
    root.style.setProperty('--sat',  result["sat"]);

});
//made by owaiso
