function adicionarTarefa() {
    const input = document.getElementById("tarefaInput");
    const texto = input.value;

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const lista = document.getElementById("listaTarefas");

    const li = document.createElement("li");
    li.textContent = texto;

    const botaoRemover = document.createElement("span");
    botaoRemover.textContent = "❌";
    botaoRemover.classList.add("remover");

    botaoRemover.onclick = function() {
        li.remove();
    };

    li.appendChild(botaoRemover);
    lista.appendChild(li);

    input.value = "";
}