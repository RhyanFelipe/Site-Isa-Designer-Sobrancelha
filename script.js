const data = {
    design: {
        icon: '<i class="fa-regular fa-eye"></i>',
        title: "Design Simples",
        content: `
            <img src="imagens/design-simples.png" class="modal-photo">

            <span class="price">R$ 35</span>

            <p>
                Modelagem personalizada para valorizar o formato natural das sobrancelhas,
                deixando o olhar mais harmônico, limpo e delicado.
            </p>

            <h3>Indicado para:</h3>

            <ul>
                <li>Realçar o olhar naturalmente.</li>
                <li>Remover excessos e alinhar o formato.</li>
                <li>Manter as sobrancelhas bem cuidadas.</li>
            </ul>

            <button class="modal-btn" onclick="agendarServico('Design Simples - R$ 35')">
                Agendar esse serviço
            </button>
        `
    },

    henna: {
        icon: '<i class="fa-solid fa-wand-magic-sparkles"></i>',
        title: "Design com Henna",
        content: `
            <img src="imagens/design-henna.png" class="modal-photo">

            <span class="price">R$ 45</span>

            <p>
                Une a modelagem das sobrancelhas com preenchimento temporário,
                trazendo mais definição, destaque e acabamento para o olhar.
            </p>

            <h3>Indicado para:</h3>

            <ul>
                <li>Corrigir pequenas falhas.</li>
                <li>Dar mais definição ao desenho.</li>
                <li>Deixar o olhar mais marcante.</li>
            </ul>

            <button class="modal-btn" onclick="agendarServico('Design com Henna - R$ 45')">
                Agendar esse serviço
            </button>
        `
    },

    brow: {
        icon: '<i class="fa-regular fa-star"></i>',
        title: "Brow Lamination",
        content: `
            <img src="imagens/brow-lamination.png" class="modal-photo">

            <span class="price">R$ 95</span>

            <p>
                Procedimento que alinha os fios das sobrancelhas,
                deixando um visual mais preenchido, moderno e elegante.
            </p>

            <h3>Indicado para:</h3>

            <ul>
                <li>Sobrancelhas com fios desalinhados.</li>
                <li>Visual mais volumoso e definido.</li>
                <li>Acabamento sofisticado.</li>
            </ul>

            <button class="modal-btn" onclick="agendarServico('Brow Lamination - R$ 95')">
                Agendar esse serviço
            </button>
        `
    },

    buco: {
        icon: '<i class="fa-regular fa-face-smile"></i>',
        title: "Buço",
        content: `
            <img src="imagens/buco.png" class="modal-photo">

            <span class="price">R$ 5</span>

            <p>
                Remoção do buço para deixar a pele mais lisinha,
                limpa e com acabamento mais delicado.
            </p>

            <h3>Indicado para:</h3>

            <ul>
                <li>Remover pelos indesejados.</li>
                <li>Melhorar o acabamento da região do rosto.</li>
                <li>Complementar o atendimento de sobrancelhas.</li>
            </ul>

            <button class="modal-btn" onclick="agendarServico('Buço - R$ 5')">
                Agendar esse serviço
            </button>
        `
    },

    promocao: {
        icon: '<i class="fa-regular fa-gift"></i>',
        title: "Promoções e sorteios",
        content: `
            <p>
                Acompanhe o Instagram <strong>@_isabelagdesign</strong>
                para ficar por dentro das novidades, promoções e sorteios especiais.
            </p>

            <p>
                Em datas comemorativas e campanhas especiais, poderão surgir
                condições exclusivas para novas clientes e clientes que retornam.
            </p>

            <a href="https://instagram.com/_isabelagdesign" target="_blank" class="modal-btn link-btn">
                Ver Instagram
            </a>
        `
    },

    fidelidade: {
        icon: '<i class="fa-regular fa-circle-check"></i>',
        title: "Programa fidelidade",
        content: `
            <p>
                Em breve: benefícios exclusivos para clientes que acompanham
                e confiam no nosso trabalho.
            </p>

            <p>
                A ideia é criar uma forma especial de recompensar quem retorna,
                indica amigas e mantém seus cuidados em dia.
            </p>

            <span class="price">Em breve</span>
        `
    }
};

function openModal(key) {
    const item = data[key];

    if (!item) {
        console.error("Modal não encontrado:", key);
        return;
    }

    document.getElementById("modalIcon").innerHTML = item.icon;
    document.getElementById("modalTitle").innerHTML = item.title;
    document.getElementById("modalContent").innerHTML = item.content;

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function agendarServico(servico) {
    closeModal();

    const selectServico = document.getElementById("servico");

    if (selectServico) {
        selectServico.value = servico;
    }

    document.getElementById("agendamento").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const whatsapp = document.getElementById("whatsapp").value.trim();
    const servico = document.getElementById("servico").value;
    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;
    const observacao = document.getElementById("observacao").value.trim();

    const mensagem = `
Olá Isabela! Tudo bem?

Meu nome é ${nome}.

Gostaria de verificar disponibilidade para:

Serviço: ${servico}
Data: ${formatarData(data)}
Horário: ${horario}

Meu WhatsApp: ${whatsapp}

${observacao ? "Observação: " + observacao : ""}
    `;

    const numeroIsabela = "5543998407397";

    const url = `https://wa.me/${numeroIsabela}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");
});

function formatarData(data) {
    if (!data) return "";

    const partes = data.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

window.addEventListener("click", function (e) {
    const modal = document.getElementById("modal");

    if (e.target === modal) {
        closeModal();
    }
});

window.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        closeModal();
    }
});