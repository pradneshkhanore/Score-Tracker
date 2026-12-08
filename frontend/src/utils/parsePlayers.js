// Turns a multi-line string into a clean array of player names.
// "Rohit\n  Virat \n\nDhoni" -> ["Rohit", "Virat", "Dhoni"]

export function parsePlayers(text) {
  return text
    .split("\n")                    // break the text into lines
    .map((name) => name.trim())     // remove extra spaces from each line
    .filter((name) => name !== ""); // throw away empty lines
}