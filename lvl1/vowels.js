const word = 'semangat'
function countVowels(str) {
    const vowels = ['a', 'i', 'u', 'e', 'o']
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++
        }
    }
    return count
}
console.log(countVowels(word))
