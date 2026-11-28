# gameFi

Jogos para crianças, em português de Portugal. Abrem no browser (computador ou iPhone), sem instalar nada.

- **Viali** — nave espacial por níveis (`viali/`).
- **Plus** — números e letras pelos livros "Vamos!" do 1.º ano, com cartas Komidex (`plus/`).

As cartas ganhas no Plus dão poderes à nave do Viali.

## Como abrir

Abre `index.html`: escolhe ou cria o jogador (nome, idade e animal) e depois o jogo.
No iPhone, abre o endereço no Safari e escolhe "Adicionar ao ecrã principal".

## Estrutura

```
index.html, inicio.css, inicio.js   ecrã inicial (jogadores e jogos)
shared/conta.js                     conta do jogador, partilhada pelos jogos
shared/base.css, shared/fx.js       estilos comuns e confetes
viali/                              jogo da nave
plus/                               números (escola.js) e palavras (palavras.js)
```

Os jogadores e o progresso ficam guardados só no aparelho (localStorage).
Para apagar todos os jogadores em todos os aparelhos, sobe `DATA_VERSION` em `shared/conta.js`.
