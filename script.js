const form = document.getElementById("formAgendamento");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;
    let hasEmptyFields = false;

    const inputs = form.querySelectorAll("input[required]");

    // limpa erros anteriores
    inputs.forEach(input => {
        input.classList.remove("erro");
    });

    // valida inputs normais
    inputs.forEach(input => {
        if (input.type !== "radio" && !input.value.trim()) {
            input.classList.add("erro");
            hasEmptyFields = true;
            isValid = false;
        }
    });

    // alerta geral de campos vazios
    if (hasEmptyFields) {
        alert("Preencha os campos vazios.");
        return;
    }

    // valida sexo
    const sexoChecked = [...form.querySelectorAll("input[name='sexo']")]
        .some(r => r.checked);

    if (!sexoChecked) {
        alert("Selecione o sexo.");
        isValid = false;
        return;
    }

    // valida serviço
    const servicoChecked = [...form.querySelectorAll("input[name='servico']")]
        .some(r => r.checked);

    if (!servicoChecked) {
        alert("Selecione um serviço.");
        isValid = false;
        return; // para evitar alertas múltiplos
    }

    // valida método
    const metodoChecked = [...form.querySelectorAll("input[name='metodo']")]
        .some(r => r.checked);

    if (!metodoChecked) {
        alert("Selecione um método de atendimento.");
        isValid = false;
        return;
    }

    // sucesso
    if (isValid) {
        alert("Agendamento realizado com sucesso! 🐾");
        form.reset();
    }
});