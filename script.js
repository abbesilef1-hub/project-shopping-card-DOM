

// premier carte
var minus=document.getElementById("minus1");
var plus=document.getElementById("plus1");

plus.addEventListener("click", function(){
    plus1.previousElementSibling.value++
    updateTotal1();
    totalFinal();
})

minus.addEventListener("click", function(){
    if(q1.value>1){
        minus1.nextElementSibling.value--
        updateTotal1();
        totalFinal();
    }
})

var like1=document.getElementById("like1");
like1.addEventListener("click", function(){
    like1.style.color="red"
})

var delete1=document.getElementById("delete1");
var item1=document.getElementById("item1")
delete1.addEventListener("click", function(){
    item1.remove();
    totalFinal();
})



// "dataset" : un petit espace “caché” dans le code HTML pour stocker des informations.
// "p1.dataset.price" : va contenir le prix original du produit, qui ne changera jamais même si "p1.textContent" est modifié.
// "!p1.dataset.price" signifie : “si le prix original n’existe pas encore, alors on le crée”.
if (!p1.dataset.price) {
    p1.dataset.price = p1.textContent;
}

function updateTotal1() {
    // "p1.dataset.price" : récupère le prix initial du produit stocké dans le <p> via l’attribut data-price.
    // "parseFloat(...)" : transforme cette valeur texte en nombre à virgule, pour pouvoir faire des calculs.
    let price1 = parseFloat(p1.dataset.price);
    // "q1.value" : récupère la quantité saisie dans l’input.
    // "parseInt(...)" : transforme la valeur en nombre entier.
    let qty1 = parseInt(q1.value);
    // ".toFixed(2)" : arrondit le résultat à 2 décimales (format monétaire).
    p1.textContent = (price1 * qty1).toFixed(2);
}




// deuxieme carte
var minus=document.getElementById("minus2");
var plus=document.getElementById("plus2");

plus.addEventListener("click", function(){
    plus2.previousElementSibling.value++
    updateTotal2();
    totalFinal();
})

minus.addEventListener("click", function(){
    if(q2.value>1){
        minus2.nextElementSibling.value--
        updateTotal2();
        totalFinal();
    }
})

var like2=document.getElementById("like2");
like2.addEventListener("click", function(){
    like2.style.color="red"
})

var delete2=document.getElementById("delete2");
var item2=document.getElementById("item2")
delete2.addEventListener("click", function(){
    item2.remove();
    totalFinal();
})


if (!p2.dataset.price) {
    p2.dataset.price = p2.textContent;
}
function updateTotal2() {
    let price2 = parseFloat(p2.dataset.price);
    let qty2 = parseInt(q2.value);

    p2.textContent = (price2 * qty2).toFixed(2);
}




// troisième carte
var minus=document.getElementById("minus3");
var plus=document.getElementById("plus3");

plus.addEventListener("click", function(){
    plus3.previousElementSibling.value++
    updateTotal3();
    totalFinal();
})

minus.addEventListener("click", function(){
    if(q3.value>1){
        minus3.nextElementSibling.value--
        updateTotal3();
        totalFinal();
    }
})

var like3=document.getElementById("like3");
like3.addEventListener("click", function(){
    like3.style.color="red"
})

var delete3=document.getElementById("delete3");
var item3=document.getElementById("item3")
delete3.addEventListener("click", function(){
    item3.remove();
    totalFinal();
})



if (!p3.dataset.price) {
    p3.dataset.price = p3.textContent;
}
function updateTotal3() {
    let price3 = parseFloat(p3.dataset.price);
    let qty3 = parseInt(q3.value);

    p3.textContent = (price3 * qty3).toFixed(2);
}




function totalFinal() {
    // création d'une variable total initialisé à 0 et servira à additionner le prix de tous les produits.
    let total = 0;
    // "document.querySelectorAll(".price")" : sélectionne tous les éléments HTML qui ont la classe "price".
    // "".forEach(p => { ... })" : pour chaque élément trouvé, on exécute une fonction.
    // p représente un élément <p> de prix à chaque tour de boucle.
    document.querySelectorAll(".price").forEach(p => {
        // "p.textContent" : récupère le texte à l’intérieur du <p>.
        // "parseFloat(...)" : pour convertir le texte en nombre à virgule (float).
        total += parseFloat(p.textContent);
    });

    finalPrice.value = total.toFixed(2);
}
















