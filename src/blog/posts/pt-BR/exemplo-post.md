---
title: Exemplo de post
date: 2026-01-01
alternateUrl: /blog/posts/en/example-post/
---

# Introdução ao Universo Quântico

Lorem ipsum dolor sit amet, **consectetur adipiscing elit**. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

## Conceitos Fundamentais

Aqui temos um parágrafo com *texto em itálico*, **texto em negrito**, e até mesmo ***ambos combinados***. Também podemos usar `código inline` no meio do texto para destacar termos técnicos como `useState` ou `async/await`.

### Lista não-ordenada aninhada

- Primeiro item da lista principal
  - Subitem com mais detalhes
  - Outro subitem importante
    - Item ainda mais profundo
    - Mais um nível de profundidade
- Segundo item principal
  - Com um subitem só
- Terceiro item sem filhos

### Lista ordenada

1. Primeiro passo do tutorial
2. Segundo passo, bem importante
3. Terceiro passo com sub-passos:
   1. Sub-passo A
   2. Sub-passo B
   3. Sub-passo C
4. Passo final

## Blocos de Código

Aqui um bloco de código TypeScript:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

async function fetchUser(id: number): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.status}`);
  }
  return response.json();
}
```

E um bloco de Python pra variar:

```python
def fibonacci(n: int) -> list[int]:
    """Generate fibonacci sequence up to n terms."""
    sequence = [0, 1]
    while len(sequence) < n:
        sequence.append(sequence[-1] + sequence[-2])
    return sequence[:n]

print(fibonacci(10))
```

## Tabelas

| Linguagem  | Paradigma         | Ano  | Popularidade |
|------------|-------------------|------|--------------|
| TypeScript | Multi-paradigma   | 2012 | Alta         |
| Go         | Procedural        | 2009 | Crescente    |
| Rust       | Multi-paradigma   | 2010 | Crescente    |
| Python     | Multi-paradigma   | 1991 | Muito Alta   |

## Citações e Links

> "A simplicidade é a sofisticação suprema." — Leonardo da Vinci

Você pode visitar [o site da Anthropic](https://www.anthropic.com) ou consultar a [documentação do TypeScript](https://www.typescriptlang.org/docs/) para mais detalhes.

### Citação aninhada

> Este é um nível de citação.
>
>> E aqui temos uma citação dentro de outra.
>>
>>> E ainda mais um nível pra testar o render.

## Elementos Inline

Aqui temos ~~texto riscado~~, uma referência a tecla <kbd>Ctrl</kbd> + <kbd>C</kbd>, e uma equação simples: `E = mc²`.

---

# Padrões Arquiteturais Modernos

A separação entre `frontend` e `backend` tem evoluído bastante nos últimos anos. Conceitos como **BFF** (Backend for Frontend), **Edge Computing**, e **Serverless** mudaram a forma como pensamos aplicações distribuídas.

## Microsserviços vs Monolito

- **Monolito**: arquitetura tradicional, mais simples de começar
  - Vantagens: deploy único, debugging simples
  - Desvantagens: escalabilidade limitada, acoplamento alto
- **Microsserviços**: arquitetura distribuída
  - Vantagens: escala independente, equipes autônomas
  - Desvantagens: complexidade operacional, latência de rede

### Quando usar cada um?

1. Comece sempre com monolito modular
2. Identifique gargalos reais de escalabilidade
3. Extraia serviços apenas quando justificado
4. Mantenha contratos bem definidos entre serviços

---

# Tarefas e Checklists

Lista de tarefas com checkboxes:

- [x] Configurar ambiente de desenvolvimento
- [x] Criar repositório no GitHub
- [ ] Implementar autenticação JWT
- [ ] Configurar CI/CD
- [ ] Deploy em produção
- [ ] Escrever documentação

## Definições

Term 1
: Esta é a definição do primeiro termo.

Term 2
: Esta é a definição do segundo termo, que pode ser bem mais longa e ter várias linhas se necessário.

---

# Conclusão

Esse conteúdo cobre praticamente todos os elementos básicos e intermediários de markdown: cabeçalhos de vários níveis, listas aninhadas (ordenadas e não-ordenadas), blocos de código com syntax highlighting, tabelas, citações aninhadas, links, ênfase (negrito, itálico, riscado), código inline, separadores horizontais, e checkboxes.
