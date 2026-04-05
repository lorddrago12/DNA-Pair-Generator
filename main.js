function pairElement(str) {
  let result = [];

  for (let i = 0; i < str.length; i++) {  // loop through each character
    let base = str[i];                      // get the current character

    if (base === "A") result.push(["A", "T"]);
    if (base === "T") result.push(["T", "A"]);
    if (base === "G") result.push(["G", "C"]);
    if (base === "C") result.push(["C", "G"]);
  }

  return result;
}

console.log(pairElement("ATG"));
