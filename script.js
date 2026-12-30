const touches = [...document.querySelectorAll('.bouton')];
const listeKeycode = touches.map(touche => touche.dataset.key);
const ecran = document.querySelector('.ecran');


document.addEventListener('click', (e)=>{
    const valeur= e.target.dataset.key;
    calculer(valeur);
})

const calculer=(valeur) =>{
if(listeKeycode.includes(valeur)){
    switch(valeur){
            case '8':
                ecran.textContent ="";
                break;
            case '13':
                if (ecran.textContent === '') break; 
                const expression = ecran.textContent.replace(/(?<![\d.])0+(?=\d)/g, '');
                const calcul = eval(expression);
                if (!Number.isFinite(calcul)) throw new Error('résultat impossible');
                ecran.textContent = Number(calcul.toPrecision(12));
                break;
             default:
                const indexKeycode = listeKeycode.indexOf(valeur);
                const touche = touches[indexKeycode];
                ecran.textContent += touche.innerHTML;

    }

}
}

window.addEventListener('error', (e)=>{
    alert('Une erreur est survenue dans votre calcule:' +e.message);
})