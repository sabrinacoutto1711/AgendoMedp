
const formulario = document.getElementById("formConsulta");
const lista = document.getElementById("listaConsultas");

let consultas = JSON.parse(localStorage.getItem("consultas")) || [];

function salvarConsultas() {
    localStorage.setItem("consultas", JSON.stringify(consultas));
}

function mostrarConsultas() {
    lista.innerHTML = "";

    if (consultas.length === 0) {
        lista.innerHTML = "<p>Nenhuma consulta agendada.</p>";
        return;
    }

    consultas.forEach((consulta, index) => {
        const div = document.createElement("div");
        div.className = "consulta";

        const titulo = document.createElement("h3");
        titulo.textContent = consulta.paciente;

        const medico = document.createElement("p");
        medico.textContent = "Médico: " + consulta.medico;

        const data = document.createElement("p");
        data.textContent = "Data: " + consulta.data;

        const horario = document.createElement("p");
        horario.textContent = "Horário: " + consulta.horario;

        const botao = document.createElement("button");
        botao.className = "excluir";
        botao.textContent = "Excluir consulta";

        botao.addEventListener("click", () => {
            consultas.splice(index, 1);
            salvarConsultas();
            mostrarConsultas();
        });

        div.append(titulo, medico, data, horario, botao);
        lista.appendChild(div);
    });
}

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const paciente = document.getElementById("paciente").value;
    const medico = document.getElementById("medico").value;
    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;

    const novaConsulta = {
        paciente: paciente,
        medico: medico,
        data: data,
        horario: horario
    };

    consultas.push(novaConsulta);

    salvarConsultas();
    mostrarConsultas();

    formulario.reset();

    alert("Consulta agendada com sucesso!");
});

mostrarConsultas();
