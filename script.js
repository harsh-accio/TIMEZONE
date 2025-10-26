const Submitbtn = document.getElementById('btn')
Submitbtn.addEventListener('click',()=>{
    const address = document.getElementById('address').value;
    const resultDiv = document.querySelector('.result');
    const heading = document.querySelector('.heading')
    
    fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(address)}&apiKey=b374a24c9e8348d9bfa65dd1657989a1`)
.then(resp => resp.json())
.then((geocodingResult) => {
	 
    
     if (geocodingResult.features && geocodingResult.features.length > 0) {
        const data = geocodingResult.features[0].properties;

        resultDiv.innerHTML = `
          <p>Name of Time Zone: ${data.timezone?.name || "N/A"}</p>
          <div class="long-lat">
            <p>Lat: ${data.lat}</p>
            <p>Long: ${data.lon}</p>
          </div>
          <p>Offset STD: ${data.timezone?.offset_STD || "N/A"}</p>
          <p>Offset STD Seconds : ${data.timezone?.offset_STD_seconds || "N/A"}</p>
          <p>Offset DST : ${data.timezone?.offset_DST || "N/A"}</p>
          <p>Offset DST Seconds:  ${data.timezone?.offset_DST_seconds || "N/A"}</p>
          <p>Country: ${data.country || "N/A"}</p>
          <p>Postcode: ${data.postcode || "N/A"}</p>
          <p>City: ${data.city || "N/A"}</p>
        `;
        heading.style.display="block"
        resultDiv.style.display="block"

      } else {
        resultDiv.innerHTML = `<p>No results found. Try another address.</p>`;
      }


});
})