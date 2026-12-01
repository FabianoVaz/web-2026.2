// JavaScript Object Notation - JSON

fetch("alunos.json")
.then( resp => resp.json() )
.then( array => {
    array.forEach( aluno => { 
        const miolo = document.querySelector("#miolo");
        miolo.innerHTML += `
            <li class="aluno">
                <img src="${aluno.foto}" alt="">
                <h2>${aluno.nome}</h2>
                <p>Matricula: ${aluno.matricula}</p>
                <p>${aluno.curso}</p>
            </li>
            `
    } 
    );
})
.catch( erro => console.log("Deu ruim!!"));