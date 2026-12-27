<!--made by owaiso-->

document.querySelector("#form").addEventListener('submit',(e)=>{

    e.preventDefault();

// Example usage

const input = e.target.elements[0].value;
  try {
  new URL(input);
  window.open(input,"_self");


} catch (error) {

  const newUrl = new URL(`https://${input}`);

  // Remove any leading "www." if present
  newUrl.hostname = newUrl.hostname.replace(/^www\./, "");
       setTimeout(() => {
      window.open("https://www.google.com/search?q="+input,"_self");
}, 1500);
   fetch(newUrl, {mode: 'no-cors'}).then(r=>{

          window.open(  newUrl,"_self");

  })

  .catch(e=>{

      window.open("https://www.google.com/search?q="+input,"_self");
  });

  }


});