# 🌿 Calculadora de Emissão de CO₂

Uma aplicação web moderna e acessível para estimar a emissão de dióxido de carbono (CO₂) com base na distância percorrida e no tipo de transporte utilizado.

## ✨ Características

- **Interface intuitiva**: Formulário simples com inputs semânticos (sem radio buttons)
- **Múltiplos modais de transporte**: Carro (gasolina/diesel), ônibus, moto, avião, trem/metrô
- **Cálculo de grupo**: Estima a emissão total e por pessoa
- **Design responsivo**: Otimizado para mobile e desktop
- **Acessibilidade**: HTML5 semântico com ARIA labels e navegação por teclado
- **UX de feedback**: Spinner animado durante o cálculo, mensagens de erro claras
- **Gradiente visual**: Fundo com radial gradient em tons de verde e vermelho

## 🎨 Design

**Paleta de cores:**
- Primária: `#059669` (Verde esmeralda)
- Destaque: `#ef4444` (Vermelho)
- Fundo: Gradiente dark (escala azul-escuro)

**Espaçamento:** Escala tipográfica (xs, sm, md, lg, xl)  
**Raio de bordas:** `0.5rem`  
**Sombra:** `0 8px 24px rgba(2, 6, 23, 0.10)`

## 📦 Estrutura

```
.
├── index.html       # Markup HTML5 semântico
├── styles.css       # Estilos modernos com CSS variables
├── script.js        # Lógica de cálculo e interação
└── README.md        # Este arquivo
```

### index.html
- **Header**: Título com emoji 🌿, descrição do projeto
- **Main**: Grid de 2 colunas (form + resultado)
- **Form**: Distância (km), seletor de transporte, número de pessoas
- **Resultado**: Emissão total, por pessoa, fator usado
- **Footer**: Crédito "Juan Victor Project"

### styles.css
- **Reset universal** com `box-sizing: border-box`
- **Gradient no body** com `radial-gradient`
- **Container class** para layout responsivo
- **Componentes**: `.card`, `.btn`, `.field`, `.spinner`
- **Animação**: Spinner rotativo durante cálculo

### script.js
- Validação de inputs
- Cálculo: `(distância × fator) / 1000 × pessoas`
- Spinner com transição suave
- Tratamento de erros com exibição dinâmica

## 🚀 Como usar

1. Abra `index.html` em um navegador moderno
2. Preencha a **distância** (em km)
3. Selecione o **tipo de transporte**
4. Informe a **quantidade de pessoas** (opcional, padrão 1)
5. Clique em **"Calcular"**
6. Veja o resultado em kg de CO₂

### Exemplo
- Distância: 50 km
- Transporte: Carro (gasolina) → 192 g CO₂/km
- Pessoas: 1
- **Resultado**: 9.6 kg CO₂ (50 × 192 ÷ 1000)

## 📊 Fatores de Emissão

Valores aproximados utilizados (em gramas de CO₂ por km por pessoa):

| Transporte | Fator |
|---|---|
| Carro (gasolina) | 192 g |
| Carro (diesel) | 171 g |
| Ônibus (urbano) | 105 g |
| Moto | 103 g |
| Avião (curta distância) | 255 g |
| Trem/Metro | 41 g |

*Nota: Valores podem variar conforme ocupação, combustível, rota e eficiência do veículo.*

## 🛠️ Tecnologias

- **HTML5**: Semântica com `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **CSS3**: Grid layout, custom properties (CSS variables), gradients, animações
- **JavaScript**: Vanilla JS (sem frameworks), seletores simples, event listeners

## ♿ Acessibilidade

- Semântica HTML5 apropriada
- ARIA labels (`aria-label`, `aria-describedby`, `aria-live`)
- Foco visual com `:focus` estados
- Contraste de cores adequado
- Link "Pular para conteúdo" invisível

## 📱 Responsividade

- **Mobile-first**: Design fluido com `min()`
- **Breakpoint**: 920px (layout muda de 1 coluna para 2 colunas)
- **Viewport**: Meta tags configuradas

## 🎯 Próximos passos (Ideias)

- [ ] Adicionar cálculo por **consumo de combustível (L)**
- [ ] Suporte a cálculo por **kWh** (veículos elétricos)
- [ ] Gráfico visual do resultado
- [ ] Comparação com "árvores necessárias para compensar"
- [ ] Salvar histórico de cálculos (localStorage)
- [ ] Temas claro/escuro (theme toggle)
- [ ] Suporte a múltiplos idiomas

## 👤 Autor

**Juan Victor Project**

---

**Versão:** 1.0  
**Licença:** Aberto para uso pessoal e educacional
