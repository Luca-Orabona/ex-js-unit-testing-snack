const { getInitials, createSlug, average, isPalindrome, findPostById } = require("./snack.js");

const posts = [
    { id: 1, title: "Introduzione a JavaScript", slug: "introduzione-javascript" },
    { id: 2, title: "Guida a React", slug: "guida-react" },
    { id: 3, title: "Come usare il DOM", slug: "come-usare-il-dom" },
    { id: 4, title: "Async/Await spiegato", slug: "async-await-spiegato" },
    { id: 5, title: "Consigli CSS per principianti", slug: "consigli-css-principianti" },
    { id: 6, title: "Fetch API e REST", slug: "fetch-api-rest" }
];

describe("manipolaione di stringhe", () => {

    test("La funzione getInitials restituisce le iniziali di un nome completo.", () => {
        expect(getInitials("Marco Rossi")).toBe("M-R");
    });

    test("La funzione isPalindrome verifica se una stringa è un palindromo.", () => {
        expect(isPalindrome("anna")).toBeTruthy();
        expect(isPalindrome("ciao")).toBeFalsy();
    })

})

describe("operazioni su array", () => {

    test("La funzione average calcola la media aritmetica di un array di numeri.", () => {
        expect(average([2, 4, 8, 6])).toBe(5);
        expect(() => average([2, 4, "hello", 6])).toThrow();
    });

    test('La funzione findPostById restituisce il post corretto dato l\'array di post e l\'id', () => {
        expect(findPostById(posts, 2)).toBe(posts[1]);
        expect(findPostById(posts, 7)).toBe(null);
        expect(() => findPostById(posts, "ciao")).toThrow("'ciao' non è un id");
        expect(() => findPostById([34, 67], 2)).toThrow("L'array posts non è nel formato corretto.");
    });
})

describe("generazione di slug", () => {

    test("La funzione createSlug restituisce una stringa in lowercase.", () => {
        expect(createSlug("Marco")).toBe("marco");
    });


    test("La funzione createSlug sostituisce gli spazi con -.", () => {
        expect(createSlug("ciao mondo")).toBe("ciao-mondo")
    })


    test("La funzione createSlug lancia un errore se il titolo è vuoto o non valido.", () => {
        expect(() => createSlug("")).toThrow();

    })
})











