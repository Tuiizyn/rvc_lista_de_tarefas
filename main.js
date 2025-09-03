$('form').on('submit', function(e) {
    (e).preventDefault();

    $(document).ready(function() {
    // Função de adicionar tarefa
    $("#btnAdicionar").on("click", function() {
        const texto = $("#tarefaInput").val().trim();

        if (texto === "") {
            alert("Digite uma tarefa!");
            return;
        }

        // Cria o item da lista
        const li = $("<li></li>");
        const span = $("<span class='tarefa'></span>").text(texto);
        const btnExcluir = $("<button class='btnExcluir'>Excluir</button>");

        // Evento para marcar como feito
        span.on("click", function() {
            $(this).toggleClass("feito");
        });

        // Evento para excluir a tarefa
        btnExcluir.on("click", function() {
            li.remove();
        });

        // Monta o <li>
        li.append(span, btnExcluir);
        $("#listaTarefas").append(li);

        // Limpa o input
        $("#tarefaInput").val("").focus();
        });

        // Permite adicionar com Enter
        $("#tarefaInput").on("keypress", function(e) {
        if (e.key === "Enter") {
            $("#btnAdicionar").click();
        }
        });
    });
})