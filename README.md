# 🧬 DNA Base Pair Generator

A JavaScript utility that returns the complementary DNA base pair for each nucleotide in a given string.

## ✨ Features

- Accepts any string of valid DNA bases (`A`, `T`, `G`, `C`)
- Returns a 2D array of `[base, complement]` pairs
- Handles any length strand instantly

## 🚀 Usage

```js
function pairElement(str) {
  let result = [];
  for (let i = 0; i < str.length; i++) {
    let base = str[i];
    if (base === "A") result.push(["A", "T"]);
    if (base === "T") result.push(["T", "A"]);
    if (base === "G") result.push(["G", "C"]);
    if (base === "C") result.push(["C", "G"]);
  }
  return result;
}
```

```js
pairElement("ATG");   // → [["A","T"], ["T","A"], ["G","C"]]
pairElement("GCTA");  // → [["G","C"], ["C","G"], ["T","A"], ["A","T"]]
pairElement("A");     // → [["A","T"]]
pairElement("CGAT");  // → [["C","G"], ["G","C"], ["A","T"], ["T","A"]]
```

## 🧠 How It Works

Each DNA base has exactly one complementary partner — this is the foundation of the double helix structure:

| Base | Name     | Complement | Name     |
|------|----------|------------|----------|
| `A`  | Adenine  | `T`        | Thymine  |
| `T`  | Thymine  | `A`        | Adenine  |
| `G`  | Guanine  | `C`        | Cytosine |
| `C`  | Cytosine | `G`        | Guanine  |

The function iterates over each character in the input string, matches it to its complement, and pushes both into the result array.

**Example:** `pairElement("ATG")`

```
"A" → ["A", "T"]
"T" → ["T", "A"]
"G" → ["G", "C"]

result: [["A","T"], ["T","A"], ["G","C"]] ✓
```

## 🧪 Test Cases

| Input    | Expected Output                                |
|----------|------------------------------------------------|
| `"ATG"`  | `[["A","T"], ["T","A"], ["G","C"]]`            |
| `"GCTA"` | `[["G","C"], ["C","G"], ["T","A"], ["A","T"]]` |
| `"A"`    | `[["A","T"]]`                                  |
| `"CGAT"` | `[["C","G"], ["G","C"], ["A","T"], ["T","A"]]` |

## 📁 Project Structure

```
.
└── main.js   # Core function
```

## 🛠️ Getting Started

Clone the repo:

```bash
git clone https://github.com/lorddrago12/DNA-Pair-Generator.git
cd DNA-Pair-Generator
```

Run it (Node.js):

```bash
node main.js
```

No dependencies. No build step. Just plain JavaScript.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your branch: `git checkout -b feature/my-change`
3. Commit your changes: `git commit -m 'Add my change'`
4. Push to the branch: `git push origin feature/my-change`
5. Open a Pull Request
