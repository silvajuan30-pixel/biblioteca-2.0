import { supabase } from "./supabase.js";

const output = document.getElementById("output");

// 📌 cadastrar aluno
window.cadastrarAluno = async function () {
  const nome = document.getElementById("nomeAluno").value;
  const turma = document.getElementById("turmaAluno").value;

  await supabase.from("aluno").insert([{ nome, turma }]);

  alert("Aluno cadastrado!");
};

// 📌 cadastrar livro
window.cadastrarLivro = async function () {
  const titulo = document.getElementById("tituloLivro").value;
  const autor = document.getElementById("autorLivro").value;

  await supabase.from("livro").insert([{ titulo, autor }]);

  alert("Livro cadastrado!");
};

// 📌 listar alunos
window.listarAlunos = async function () {
  const { data } = await supabase.from("aluno").select("*");
  output.textContent = JSON.stringify(data, null, 2);
};

// 📌 listar livros
window.listarLivros = async function () {
  const { data } = await supabase.from("livro").select("*");
  output.textContent = JSON.stringify(data, null, 2);
};