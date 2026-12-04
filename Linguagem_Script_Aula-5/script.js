const alunos = [];

function cadastrarAluno(nome, idade, curso) {
    const aluno = {
        nome: nome.trim(),
        idade: idade,
        curso: curso
    };
    alunos.push(aluno);
}

function exibirAlunos(lista) {
    lista.forEach(function(a) {
        console.log(a.nome.toUpperCase() + " - " + a.curso);
    });
}

cadastrarAluno("  maria ", 20, "ADS");
cadastrarAluno("luiza", 22, "Redes");
cadastrarAluno(" matheus ", 19, "ADS");

console.log("==Todos os alunos==");
exibirAlunos(alunos);

const alunosADS = alunos.filter(function(a) {
    return a.curso === "ADS";
});

console.log("\n==Alunos de ADS==");
exibirAlunos(alunosADS);

const dadosJSON = JSON.stringify(alunos);
console.log("\n==JSON==");
console.log(dadosJSON);

const alunosRecuperados = JSON.parse(dadosJSON);
console.log("\n==Alunos recuperados do JSON==");
exibirAlunos(alunosRecuperados);
