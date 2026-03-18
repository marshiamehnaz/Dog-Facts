const URL="https://dogapi.dog/api/v2/facts";
const factPara= document.querySelector("#fact");
const btn = document.querySelector("#btn");



const getFacts =async ()=>{
    console.log("Getting data...");
    let response= await fetch(URL);
    console.log(response);
    let data = await response.json();
    console.log(data.data[0].attributes.body);
    factPara.innerText =data.data[0].attributes.body;

};
btn.addEventListener("click",getFacts);

getFacts();


