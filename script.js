//Ajustez la quantité de chaque article grâce à ; des boutons "+" et "-".

document.querySelector('#plus1').addEventListener("click", function(e){
    e.preventDefault();

    let quantiteActuel = parseInt(document.querySelector('#quantite1').innerText);
    quantiteActuel = quantiteActuel + 1;
    document.querySelector('#quantite1').innerText = quantiteActuel;
      calculTotal();
});


document.querySelector('#moins1').addEventListener('click', function(e){
    e.preventDefault()

    let quantiteActuel = parseInt(document.querySelector('#quantite1').innerText)
    if (quantiteActuel > 0 ){
        quantiteActuel = quantiteActuel - 1;
        document.querySelector('#quantite1').innerText = quantiteActuel;
    }
      calculTotal();
})


document.querySelector('#plus2').addEventListener("click", function(e){
    e.preventDefault();

    let quantiteActuel = parseInt(document.querySelector('#quantite2').innerText);
    quantiteActuel = quantiteActuel + 1;
    document.querySelector('#quantite2').innerText = quantiteActuel;
      calculTotal();
});


document.querySelector('#moins2').addEventListener('click', function(e){
    e.preventDefault()

    let quantiteActuel = parseInt(document.querySelector('#quantite2').innerText)
    if (quantiteActuel > 0 ){
        quantiteActuel = quantiteActuel - 1;
        document.querySelector('#quantite2').innerText = quantiteActuel;
    }
      calculTotal();
})


document.querySelector('#plus3').addEventListener("click", function(e){
    e.preventDefault();

    let quantiteActuel = parseInt(document.querySelector('#quantite3').innerText);
    quantiteActuel = quantiteActuel + 1;
    document.querySelector('#quantite3').innerText = quantiteActuel;
      calculTotal();
});


document.querySelector('#moins3').addEventListener('click', function(e){
    e.preventDefault()

    let quantiteActuel = parseInt(document.querySelector('#quantite3').innerText)
    if (quantiteActuel > 0 ){
        quantiteActuel = quantiteActuel - 1;
        document.querySelector('#quantite3').innerText = quantiteActuel;
    }
      calculTotal();
})


function calculTotal() {
  let total = 0;

  total += parseInt(document.querySelector("#quantite1").innerText) * 100;
  total += parseInt(document.querySelector("#quantite2").innerText) * 20;
  total += parseInt(document.querySelector("#quantite3").innerText) * 50;

  document.querySelector("#total").innerText = total;
}





//Aimer des articles grâce à un bouton cliquable en forme de cœur qui changea de couleur en conséquence.

document.querySelector('#coeur1').addEventListener('click', function(e){
    e.preventDefault()

    let coeur = (document.querySelector('#coeur1'));
    if(coeur.style.color=== "red"){
        coeur.style.color="black";
    }else{
        coeur.style.color="red";
    }
})


document.querySelector('#coeur2').addEventListener('click', function(e){
    e.preventDefault()

    let coeur = (document.querySelector('#coeur2'))
    if(coeur.style.color === "red"){
        coeur.style.color = "black";
    }else{
        coeur.style.color = "red"
    }
})


document.querySelector('#coeur3').addEventListener('click', function(e){
    e.preventDefault()

    let coeur = (document.querySelector('#coeur3'))
    if(coeur.style.color === "red"){
        coeur.style.color = "black"
    }else{
        coeur.style.color = "red"
    }
})



// suppressions

document.querySelector("#supp1").addEventListener("click", function () {
  this.closest(".card").remove();
  calculTotal();
});


document.querySelector("#supp2").addEventListener("click", function () {
  this.closest(".card").remove();
  calculTotal();
});


document.querySelector("#supp3").addEventListener("click", function () {
  this.closest(".card").remove();
  calculTotal();
});



//calculer le prix total