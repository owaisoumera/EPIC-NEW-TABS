const root = document.querySelector(':root');
<!--made by owaiso-->
function updatecols(){
    chrome.storage.local.get(["style"]).then((result) => {
      if (result === undefined){
          chrome.storage.local.set({"style":0}).then(() => {
            updatestyle();
});
      }else{
          updatestyle();
      }
});
      chrome.storage.local.get(["sat"]).then((result) => {
      if (result === undefined){
          chrome.storage.local.set({"sat":'100%'}).then(() => {
        root.style.setProperty('--sat', "100%");
});
      }else{
        root.style.setProperty('--sat', result["sat"]);
      }
});
    chrome.storage.local.get(["hue"]).then((result) => {
      if (result === undefined){
          chrome.storage.local.set({"hue":'0deg'}).then(() => {
        root.style.setProperty('--col', "0deg");
});
      }else{
        root.style.setProperty('--col', result["hue"]);
      }
});
<!--made by owaiso-->

}
function updatestyle(){
    chrome.storage.local.get(["style"]).then((result) => {
        switch (result["style"]) {

              case '0':
                  document.getElementById("pagestyle").setAttribute("href", "css/css_clear.css");

                break;
                case '1':
                  document.getElementById("pagestyle").setAttribute("href", "css/css_glass.css");

                      break;
                case '2':
                  document.getElementById("pagestyle").setAttribute("href", "css/css_rain.css");

                      break;
                case '3':
                  document.getElementById("pagestyle").setAttribute("href", "css/css_rain2.css");

                      break;

              default:
                  document.getElementById("pagestyle").setAttribute("href", "css/css_clear.css");
}
      });

}
updatecols()
chrome.storage.onChanged.addListener((changes, namespace) => {
  updatecols()
});

  chrome.storage.local.get(["style"]).then((result) => {
      if (result === undefined){
          chrome.storage.local.set({"style":0}).then(() => {
            updatestyle();
});
      }else{
          updatestyle();
      }
});
<!--made by owaiso-->

