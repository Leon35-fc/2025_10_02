/* ESERCIZIO 1
 Scrivi una funzione di nome "area", che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const area = function(l1=0, l2=0){
   
    moltiplicazione = l1*l2*2
   
    if(moltiplicazione !== 0){
        return moltiplicazione
    } else {
        return 'Errore : servono due valori'
    }           
}
console.log(area(2,3))

/* ESERCIZIO 2
 Scrivi una funzione di nome "crazySum", che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma dei due parametri, ma se il valore dei due parametri è il medesimo deve invece tornare
 la loro somma moltiplicata per tre.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const crazySum = function(num1=0, num2=0){
    
    somma = num1 + num2
    sommaPazza = (somma)*3
    
    if(num1 !== num2){
        return somma
    } else {
        return sommaPazza
    }

}
console.log("La somma di 4 e 5 è", crazySum(4,5))
console.log("La somma pazza di 4 e 4 è", crazySum(4,4))

/* ESERCIZIO 3
 Scrivi una funzione di nome "crazyDiff" che calcola la differenza assoluta tra un numero fornito come parametro e 19.
 Deve inoltre tornare la differenza assoluta moltiplicata per tre qualora il numero fornito sia maggiore di 19.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const crazyDiff = function(n1){
    if(n1 < 19){
        absDiff = 19 - n1
        return absDiff
    } else {
        crazyAbsDiff = (n1 - 19)*3
        return crazyAbsDiff
    }

}
console.log("La differenza assoluta fra 19 e 8 è", crazyDiff(8))
console.log("La differenza assoluta pazza fra 19 e 28 è", crazyDiff(28))

/* ESERCIZIO 4
 Scrivi una funzione di nome "boundary" che accetta un numero intero n come parametro, e ritorna true se n è compreso tra 20 e 100 (incluso) oppure
 se n è uguale a 400.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const boundary = function(n1){

    if(n1 > 10 && n1 <= 100 || n1 === 400){
        return true
    }
}
console.log(boundary(40))

/* ESERCIZIO 5
 Scrivi una funzione di nome "epify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "EPICODE" all'inizio della stringa fornita, ma se la stringa fornita comincia già con "EPICODE" allora deve
 ritornare la stringa originale senza alterarla.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const epify = function(strng1){
    
    if(strng1.toUpperCase() === 'EPICODE'){
        return 'EPICODE'
    } else {
        return 'EPICODE' + ' '+ strng1
    }
}

console.log(epify('epicode'))

/* ESERCIZIO 6
 Scrivi una funzione di nome "check3and7" che accetta un numero positivo come parametro. La funzione deve controllare che il parametro sia un multiplo
 di 3 o di 7. (Suggerimento: usa l'operatore modulo)
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const check3and7=function(n1){
    if( n1%3 === 0 || n1%7 === 0 ){
        return true
    }

}
console.log(check3and7(24))

/* ESERCIZIO 7
 Scrivi una funzione di nome "reverseString", il cui scopo è invertire una stringa fornita come parametro (es. "EPICODE" --> "EDOCIPE")
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const reverseString = function(strng1){
    myArr=[]
        for (let i=0; i < strng1.length; i++){
            myArr.push(strng1.at(strng1.length - (i + 1)))
        }    
        const reverseStrng1 = myArr.join()
        const reverseStrng1trim = reverseStrng1.replaceAll(",", "")
        console.log(reverseStrng1trim)
        
    return reverseStrng1trim
}
console.log(reverseString('full'))

/* ESERCIZIO 8
 Scrivi una funzione di nome "upperFirst", che riceve come parametro una stringa formata da diverse parole.
 La funzione deve rendere maiuscola la prima lettera di ogni parola contenuta nella stringa.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const upperFirst = function(longStrng){
    longArray = longStrng.split(" ")
    modLongArray = []
    console.log(longArray)
    for(let i=0; i < longArray.length; i++){
        let word = longArray[i]
        const firstL = word.charAt(0).toUpperCase()
        const theOtherPart = word.slice(1, word.length)
        const completeWord = firstL + theOtherPart 
        modLongArray.push()
        console.log('FIRST', completeWord)
    }
    const reverseStrng1 = modLongArray.join()
    const reverseStrng1trim = reverseStrng1.replaceAll(",", "")
    return reverseStrng1trim
    console.log(reverseStrng1trim)
}
console.log(upperFirst('Questa è una stringa lunga'))

/* ESERCIZIO 9
 Scrivi una funzione di nome "cutString", che riceve come parametro una stringa. La funzione deve creare una nuova stringa senza il primo e l'ultimo carattere
 della stringa originale.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

/* ESERCIZIO 10
 Scrivi una funzione di nome "giveMeRandom", che accetta come parametro un numero n e ritorna un'array contenente n numeri casuali inclusi tra 0 e 10.
*/

/* SCRIVI QUI LA TUA RISPOSTA */
