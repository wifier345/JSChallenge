
// function reverseString(str) {
//   return str.split('').reverse().join('')
// }
    
const word = 'hello'
function reverseString(str) {
    const i = str.split('').reverse().join('')
    console.log(i)
    // or :
    // return str.split('').reverse().join('')
}
reverseString(word)