// Aplica o tema antes do React carregar (evita "piscar" claro no modo escuro).
try {
  var t = localStorage.getItem('mc-theme') || 'light';
  var dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  if (dark) document.documentElement.classList.add('dark');
} catch (e) {}
