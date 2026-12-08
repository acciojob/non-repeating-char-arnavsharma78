function firstNonRepeatedChar(str) {
 // Write your code here
	if (typeof str !== 'string' || str.length === 0) {
    return null;
  }

  const freq = new Array(26).fill(0);

  for (let i = 0; i < str.length; i++) {
    freq[str.charCodeAt(i) - 97]++;
  }

  for (let i = 0; i < str.length; i++) {
    if (freq[str.charCodeAt(i) - 97] === 1) {
      return str[i];
    }
  }

  return null;
}
const input = prompt("Enter a string");
alert(firstNonRepeatedChar(input)); 
