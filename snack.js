function getInitials(nomeCompleto) {
    return nomeCompleto.split(" ").filter(Boolean).map(s => s[0].toUpperCase()).join("-")
};


function createSlug(string) {
    // return string.toLowerCase().split("").map(s => s === " " ? "-" : s).join("");
    
    if(!string ||  typeof string !== "string") {
        throw new Error("la string non può essere vuota o diversa da una stringa")
    }
    return string.toLowerCase().replaceAll(" ", "-")
};


function average(arrayNum) {
    arrayNum.forEach(num => {
        if (isNaN(num)) {
            throw new Error("bisogna inserire solo numeri")
        }
    });


    const somma = arrayNum.reduce((acc, n) => acc + n, 0)
    return somma / arrayNum.length
};


function isPalindrome (string) {
    const parolaInversa = string.trim().split("").reverse().join("");
    return string.trim() === parolaInversa
};

function findPostById (posts, id) {
     if(isNaN(id)) {
        throw new Error("'ciao' non è un id")
    } 
    
    posts.forEach(p => {
        if(p.id  === undefined || p.title  === undefined || p.slug  === undefined) {
            throw new Error("L'array posts non è nel formato corretto.")
        }
    })
    return posts.find(p => p.id === id) || null
};



module.exports = {
    getInitials,
    createSlug,
    average,
    isPalindrome,
    findPostById
}