   console.log("connected")

let submit = document.querySelector(".sendit");
 

submit.addEventListener("click", async (event) => {


   let name = document.querySelector("#name").value;
  let email = document.querySelector("#email").value;
  let message = document.querySelector("#message").value;
    
  const res = await fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email,message }) // send as JSON
  });

  window.location.href = "index1.html";  
});


 