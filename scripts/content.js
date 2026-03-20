chrome.storage.local.get(['busterAtivo'], function(resultado) {
    if (resultado.busterAtivo === true) {
        modoFurtivo(); 
    }
});

// 1. MODO FURTIVO (Sempre rodando no fundo se a extensão estiver ligada)
function modoFurtivo() {
    console.log("💥 ShortLink Buster: Furtivo Ativado.");

    // Vacinas Específicas
    if (window.location.hostname.includes("encurta.net")) {
        const ataque = setInterval(() => {
            const botaoGerar = document.querySelector('#get-link, .btn-success');
            if (botaoGerar) {
                botaoGerar.classList.remove('hidden', 'invisible');
                botaoGerar.style.display = 'block';
                botaoGerar.removeAttribute('disabled');
                if (botaoGerar.href && !botaoGerar.href.includes('javascript')) {
                    clearInterval(ataque); 
                    window.location.href = botaoGerar.href; 
                }
            }
        }, 500);
    }

    // Vacina Específica: ModsFire
    if (window.location.hostname.includes("modsfire.com")) {
        console.log("🔥 Buster atacando o ModsFire...");
        
        const ataqueModsfire = setInterval(() => {
            // Procura pela classe exata que você descobriu ou por links/botões genéricos
            const elementos = document.querySelectorAll('.download-button, a, button');
            
            for (let el of elementos) {
                const texto = el.innerText.toLowerCase();
                
                // Agora incluímos o "generate link" no nosso radar!
                if (texto.includes('generate link') || texto.includes('download file') || texto.includes('free download') || texto.includes('download link')) {
                    
                    // Evita clicar no mesmo botão repetidamente se o site estiver carregando
                    if (!el.classList.contains('buster-clicado')) {
                        console.log("⚔️ Clicando automaticamente no botão:", texto);
                        el.classList.add('buster-clicado'); // Marca para não clicar 2x no mesmo segundo
                        el.click(); 
                    }
                    
                    // Se o botão finalmente cuspir o link real, a gente pega e foge!
                    if (el.href && !el.href.includes('javascript') && !el.href.includes('#')) {
                        console.log("🎯 Link final capturado!");
                        clearInterval(ataqueModsfire);
                        window.location.href = el.href;
                    }
                }
            }
        }, 1500); 
    }

    // A Limpeza Universal (Remove só iframes chatos e tenta decodificar links, mas não pinta nada)
    setInterval(() => {
        document.querySelectorAll('iframe, .overlay').forEach(el => el.remove());
    }, 1000);

    const elementosSuspeitos = document.querySelectorAll('[data-url], [data-link]');
    elementosSuspeitos.forEach(el => {
        let possivelLink = el.getAttribute('data-url') || el.getAttribute('data-link');
        if (possivelLink) {
            try {
                let decodificado = atob(possivelLink);
                if (decodificado.startsWith('http')) console.log("🔗 Link ofuscado: ", decodificado);
            } catch (e) { }
        }
    });
}

// 2. O ESCUTADOR DE RÁDIO (Fica aguardando você clicar no Raio-X lá no popup)
chrome.runtime.onMessage.addListener(function(mensagem, remetente, resposta) {
    if (mensagem.acao === "DISPARAR_RAIO_X") {
        dispararRaioX();
    }
});

// 3. MODO RAIO-X (O escandaloso, só acionado manualmente)
function dispararRaioX() {
    console.log("☢️ RAIO-X DISPARADO! Revelando segredos da página...");
    
    const todosElementos = document.querySelectorAll('a, button, div, form, span');
    let revelados = 0;

    todosElementos.forEach(el => {
        const estilo = window.getComputedStyle(el);
        if (estilo.display === 'none' || el.classList.contains('hidden') || estilo.opacity === '0') {
            el.style.display = 'block';
            el.style.opacity = '1';
            el.style.border = '3px solid #ff00ff'; // Borda Magenta
            el.style.backgroundColor = 'rgba(255, 0, 255, 0.1)';
            el.style.zIndex = '999999';
            revelados++;
        }
    });

    alert(`Buster Raio-X ☢️\nForçamos a exibição de ${revelados} elementos escondidos nesta página!`);
}