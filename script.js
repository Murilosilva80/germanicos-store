// Função simples para copiar texto
document.querySelectorAll('button.copy').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const target = btn.getAttribute('data-copy');
    const text = document.getElementById(target).textContent.trim();
    navigator.clipboard && navigator.clipboard.writeText(text).then(()=>{
      btn.textContent = 'Copiado!';
      setTimeout(()=> btn.textContent = (target === 'email' ? 'Copiar email' : 'Copiar telefone'),1500);
    }).catch(()=>{
      alert('Não foi possível copiar — selecione e copie manualmente: ' + text);
    })
  })
})

// Permite injetar seu email/telefone via querystring ?email=...&phone=...
(function(){
  const params = new URLSearchParams(location.search);
  const e = params.get('email');
  const p = params.get('phone');
  if(e) document.getElementById('email').textContent = e;
  if(p) document.getElementById('phone').textContent = p;
})();

// Scroll automático removido; use o botão manual que será adicionado ao HTML

// Clique handler manual removido — a rolagem agora é feita pelo mouse/trackpad
