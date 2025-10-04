function performStringOperations() {
  let name = document.getElementById("name").value.trim();
  let address = document.getElementById("address").value.trim();
  
  if (!name || !address) {
    alert("Please enter both Name and Address");
    return;
  }

  // Helper functions
  function reverseString(str) {
    return str.split("").reverse().join("");
  }

  function indexOfFirstVowel(str) {
    const vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
      if (vowels.includes(str[i])) return i;
    }
    return -1;
  }

  let results = `
    <h3>String Operations Results:</h3>
    <p><b>Original Values:</b> Name: "${name}", Address: "${address}"</p>
    <p><b>Length:</b> Name length: ${name.length}, Address length: ${address.length}</p>
    <p><b>Uppercase:</b> Name: "${name.toUpperCase()}", Address: "${address.toUpperCase()}"</p>
    <p><b>Lowercase:</b> Name: "${name.toLowerCase()}", Address: "${address.toLowerCase()}"</p>
    <p><b>First Character:</b> Name: "${name.charAt(0)}", Address: "${address.charAt(0)}"</p>
    <p><b>Last Character:</b> Name: "${name.charAt(name.length-1)}", Address: "${address.charAt(address.length-1)}"</p>
    <p><b>Reversed:</b> Name: "${reverseString(name)}", Address: "${reverseString(address)}"</p>
    <p><b>Substring (first 3 characters):</b> Name: "${name.substring(0,3)}", Address: "${address.substring(0,3)}"</p>
    <p><b>Index of first vowel (a, e, i, o, u):</b> Name: ${indexOfFirstVowel(name)}, Address: ${indexOfFirstVowel(address)}</p>
    <p><b>Replace spaces with underscores:</b> Name: "${name.replace(/\s/g,"_")}", Address: "${address.replace(/\s/g,"_")}"</p>
    <p><b>Word count:</b> Name: ${name.split(" ").filter(w=>w).length} words, Address: ${address.split(" ").filter(w=>w).length} words</p>
    <p><b>Concatenated:</b> "${name} lives at ${address}"</p>
  `;

  document.getElementById("results").innerHTML = results;
}

function clearResults() {
  document.getElementById("name").value = "";
  document.getElementById("address").value = "";
  document.getElementById("results").innerHTML = "";
}
