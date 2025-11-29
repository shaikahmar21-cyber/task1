const jobs=[
    {title:"Frontend Developer",company:"Google",location:"Hyderbad"},
    {title:"Backend Deveoper",company:"Amazon",location:"Banglore"},
    {title:"Full Stack Engineer",company:"Infosys",location:"Chennai"},
    {title:"UI/UX Designer",company:"TCS",location:"Pune"},
    {title:"java developer",company:"flipkart",location:"Amaravati"},
    {title:"c++ developer",company:"Myntra",location:"kolkata"},
    {title:"c developer",company:"Meesho",location:"goa"},
    {title:"pyton developer",company:"Facebook",location:"texas"},
    {title:"game designer",company:"uber",location:"los angles"},
    {title:"graphic designer",company:"rapido",location:"tokyo"},

]
const container=document.getElementById("jobcontainer");
const input=document.getElementById("searchbox");
function displayjobs(list){
    container.innerHTML="";


list.forEach(job=>{
    const div=document.createElement("div");
    div.className="card";
    div.innerHTML=`
    <h3>${job.title}</h3>
    <p>${job.company}</p> 
    <span>${job.location}</span>
    `;
    container.appendChild(div);
})
}
input.oninput=()=>{
    const keyword=input.value.toLowerCase();
    const filtered=jobs.filter(job=>
        job.title.toLowerCase().includes(keyword)||
        job.company.toLowerCase().includes(keyword)||
        job.location.toLowerCase().includes(keyword)
    );
    
displayjobs(filtered);

};
displayjobs(jobs);