function searchLocation(){
    const place=document.getElementById("locationInput").value;
    if(place.trim()===""){
        alert("Please enter a location");
        return;
    }
    let query=place.replace (/ /g,"+");
        //update iframe with search query
        document.getElementById("mapFrame").src="https://www.google.com/maps?q="+query+"&output=embed";
}