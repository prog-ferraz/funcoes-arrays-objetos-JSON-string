/*
const alunos = [];

const aluno = {
    nome: "Maria",
    idade: 20,
    curso: "ADS"
};

alunos.push(aluno);

function exibirAlunos(lista) {
    lista.forEach(function(a) {
        console.log(a.nome + " - " + a.curso);
    });
}

const alunosADS = alunos.filter(function(a) {
    return a.curso === "ADS";
});

aluno.nome = aluno.nome.trim().toUpperCase();

const dadosJSON = JSON.stringify(alunos);

const alunosRecuperados = JSON.parse(dadosJSON);
*/

const alunos = [];

function cadastrarAluno(nome, idade, curso) {
    const aluno = {
        nome: nome.trim(),
        idade: idade,
        curso: curso
    };
    alunos.push(aluno);
}

function exibirAlunos() {
    alunos.forEach(function(a) {
        console.log(a.nome.toUpperCase() + " - " + a.curso);
    });
}

cadastrarAluno("maria", 20, "ADS");
exibirAlunos();
const backup = JSON.stringify(alunos);
