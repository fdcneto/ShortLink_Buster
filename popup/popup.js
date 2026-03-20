document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('toggleBypass');
    const statusText = document.getElementById('statusText');
    const btnRaioX = document.getElementById('btnRaioX');

    // Inicialização da memória
    chrome.storage.local.get(['busterAtivo'], function(resultado) {
        toggle.checked = resultado.busterAtivo || false;
        atualizarVisual();
    });

    toggle.addEventListener('change', function() {
        chrome.storage.local.set({ busterAtivo: toggle.checked }, function() {
            atualizarVisual();
        });
    });

    function atualizarVisual() {
        if (toggle.checked) {
            statusText.innerText = "BUSTER ATIVADO 🔥";
            statusText.style.color = "#4CAF50";
            btnRaioX.removeAttribute('disabled'); // Libera o Raio-X
        } else {
            statusText.innerText = "DESATIVADO 💤";
            statusText.style.color = "#f44336";
            btnRaioX.setAttribute('disabled', 'true'); // Trava o Raio-X
        }
    }

    // O DISPARO DO RAIO-X
    btnRaioX.addEventListener('click', function() {
        // Acha a aba que está aberta no momento e manda uma mensagem para ela
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            chrome.tabs.sendMessage(tabs[0].id, {acao: "DISPARAR_RAIO_X"});
            
            // Dá um feedback visual no botão
            btnRaioX.innerText = "💥 Raio-X Disparado!";
            setTimeout(() => { btnRaioX.innerText = "☢️ Ativar Raio-X"; }, 2000);
        });
    });
});