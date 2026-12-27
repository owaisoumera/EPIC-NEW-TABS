"use strict";
var program;
    let randnumb = 0;

console.log("%c Extension made by Owaiso :)", 'background: linear-gradient(45deg, rgba(255,0,0,1) 0%, rgba(255,151,0,1) 16%, rgba(255,254,0,1) 32%, rgba(80,255,0,1) 43%, rgba(0,255,160,1) 50%, rgba(0,255,246,1) 57%, rgba(0,179,255,1) 65%, rgba(14,0,255,1) 77%, rgba(139,0,255,1) 85%, rgba(255,0,247,1) 91%, rgba(255,0,0,1) 96%);background-clip: text;-webkit-background-clip: text;color: transparent;font-size:32px;font-weight:bolder;');

function sorts(dict,keylist){
  const sorted = {};

  // Iterate over the list of keys.
  for (const key of keylist) {
    // If the key exists in the dictionary, add it to the sorted dictionary.
    if (key in dict) {
      sorted[key] = dict[key];
    }
  }

  // Return the sorted dictionary.
  return sorted;
}
function rand(dictthings){

    const keys = Object.keys(dictthings);
    const filteredKeys = keys.filter((key) => dictthings[key] === true);
    const randomKey = filteredKeys[Math.floor(Math.random() * filteredKeys.length)];
    let keyIndex;
    let keycount = 0;
    for (const key of keys) {

  if (key === randomKey) {
    keyIndex = keycount;
    break;
  }
  keycount +=1;
}

    const randomValue = keycount;
    return randomValue
}
    let requestId;




function main(){
  let x = -100;
  let y = -100;
  let xx = 0;
  let yy = 0;
    let x_x = 0;
  let y_y = 0;
    var canvas = document.querySelector("#canvas");


  function createShader(gl, type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    var success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
    if (success) {
      return shader;
    }

    //console.log(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
  }

  function createProgram(gl, vertexShader, fragmentShader) {
    var program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    var success = gl.getProgramParameter(program, gl.LINK_STATUS);
    if (success) {
      return program;
    }

    //console.log(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
  }
      var canvas = document.querySelector("#canvas");

    canvas.style.width = window.screen.availWidth+"px";
        canvas.style.height = window.screen.availHeight+"px";
    canvas.width = window.screen.availWidth*1.5;
    canvas.height = window.screen.availHeight*1.5;
    var gl = canvas.getContext("webgl");

    var vertshader = document.querySelector("#vert").text;
    let fragshader = document.querySelector("#frag"+randnumb).text;

    var vertshaders = createShader(gl, gl.VERTEX_SHADER, vertshader);
    var fragshaders = createShader(gl, gl.FRAGMENT_SHADER, fragshader);

     program = createProgram(gl, vertshaders, fragshaders);

    //VARS
    var posatrr = gl.getAttribLocation(program, "attr_pos");
//var color = gl.getAttribLocation(program, 'color');

    const resloc = gl.getUniformLocation(program, "iResolution");
    const tick = gl.getUniformLocation(program, "iTime");
    const mouse_xy  = gl.getUniformLocation(program, "iMouse");
    const mouse_xys  = gl.getUniformLocation(program, "iMouses");

    var posbuff = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posbuff);

    var positions = [
        1,1,
        1,-1,
        -1,-1,

        -1,-1,
        -1,1,
        1,1,
    ];

  function requestFrame() {
    if (!requestId) {
      requestId = requestAnimationFrame(render);
    }
  }
  function cancelFrame() {
      cancelAnimationFrame(requestId);
      requestId = undefined;

  }

    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

 let then = 0;
  let time = Math.random()*30;

   addEventListener("mousemove", (event) => {
    x = event.clientX*1.5;
    y = -event.clientY*1.5+canvas.height;
  });


  function render(now) {

    requestId = undefined;

    now *= 0.001;  // convert to seconds
    const elapsedTime = Math.min(now - then, 0.1);
    time += elapsedTime;
    then = now;


    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.useProgram(program);
    gl.enableVertexAttribArray(posatrr);
    //gl.enableVertexAttribArray(color);

    gl.bindBuffer(gl.ARRAY_BUFFER, posbuff);

    //VARS
    gl.uniform2f(resloc, gl.canvas.width, gl.canvas.height);
    xx += (x-xx)/3.
    yy += (y-yy)/3.
    x_x += (x-x_x)/20.
    y_y += (y-y_y)/20.
    gl.uniform2f(mouse_xy, xx, yy);
    gl.uniform2f(mouse_xys, x_x, y_y);

    gl.uniform1f(tick, time);


    var size = 2;          // 2 components per iteration
    var type = gl.FLOAT;   // the data is 32bit floats
    var normalize = false; // don't normalize the data
    var stride = 0;        // 0 = move forward size * sizeof(type) each iteration to get the next position
    var offset = 0;        // start at the beginning of the buffer
    gl.vertexAttribPointer(
      posatrr, size, type, normalize, stride, offset);
    //gl.vertexAttribPointer(
      //color, size, type, normalize, size*6., size*3);
    var primitiveType = gl.TRIANGLES;
    var offset = 0;
    var count =6;
    gl.drawArrays(primitiveType, offset, count);

  requestFrame();

  }


  requestFrame();
// let r;
//    chrome.storage.onChanged.addListener((changes, namespace) => {
//        console.log("a")
//
//        start();
//        r=1
//
// })
//     if (r===1){
//         return 0;
//     }

}

function start() {
    let dictthing;


        chrome.storage.local.get(["neon","checker","water","ghost","laser","box","dots","hex"]).then((result) => {
        dictthing = sorts(result, ["checker", "neon", "water", "ghost", "laser", "box", "dots", "hex"]);

        if (dictthing["neon"] === undefined) {
            chrome.storage.local.set({
                "neon": true,
                "water": true,
                "ghost": true,
                "checker": true,
                "laser": true,
                "box": true,
                "dots": true,
                "hex": true,
                "hue": "0",
                "sat": "100%",
                "style": "0",


            }).then(() => {
            chrome.storage.local.get(["neon", "checker", "water", "ghost", "laser", "box", "dots", "hex"]).then((result) => {

                dictthing = sorts(result, ["checker", "neon", "water", "ghost", "laser", "box", "dots", "hex"]);


            });
            });


        }
    randnumb = rand(dictthing);
    main();
})




addEventListener("load", (event) => {

        var style = document.createElement("style");
document.body.appendChild(style);
chrome.storage.local.get(["urls","hrefs"], (result) => {
    if (!(result["urls"] === undefined)) {for (let i = 0; i < result["urls"].length; i++) {
        document.getElementById("flex").innerHTML += `<a class="link" id=a${i+1} href="${result["hrefs"][i]}"></a>`;
 style.innerHTML+=(`#a${i+1}::after { background-image: url(https://s2.googleusercontent.com/s2/favicons?sz=128&domain=${result["hrefs"][i]}); }`);
    }
            randnumb = rand(dictthing);
        let rands = Math.floor(-(Math.random() * 5));
    for (let i = 0; i < result["urls"].length; i++){

            document.getElementsByClassName("link")[i].style.setProperty("--animedelay",rands - i*.75 +"s");
    }}}
);


});


}

start();

chrome.storage.onChanged.addListener(function(changes, namespace) {
location.reload()});


