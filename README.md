# Portfólio de design gráfico & ilustração

Site estático, responsivo e sem dependências de build. A direção visual combina tipografia expressiva, composição brutalista e bastante espaço para manter o foco nos projetos.

## Personalização antes de divulgar

O site já pode ser publicado, mas os dados abaixo ainda são exemplos editáveis:

- Troque `[ SEU NOME ]` e `SEU NOME` pelo seu nome em `index.html`.
- Atualize `seuemail@exemplo.com` e os links do Instagram e Behance no rodapé.
- Substitua os quatro estudos autorais em `script.js` por projetos reais. Cada item tem título, categoria, descrição, disciplina e arte SVG própria.
- Ajuste a apresentação, serviços e localização ao seu perfil.
- Atualize o ano/local na faixa superior se desejar.

## Editor visual

Abra `editor.html` pelo preview local ou pelo GitHub Pages. O editor permite ajustar os textos, serviços, links e projetos, enviar imagens (convertidas para WebP) e pré-visualizar as mudanças no mesmo navegador. **Salvar alterações** guarda o rascunho somente nesse navegador. Para publicar para todos, use **Baixar content.json** e substitua o arquivo `content.json` no GitHub com o arquivo baixado. Depois do commit, o Pages atualiza o site.

## Funções incluídas

- Portfólio com filtros por identidade, ilustração e editorial.
- Cartões que abrem uma janela com resumo e disciplinas de cada trabalho.
- Apresentação pessoal e lista objetiva de serviços.
- Contato por e-mail e acesso às redes.
- Navegação compacta para celular, link para pular ao conteúdo e respeito à preferência por movimento reduzido.
- Layout responsivo e metadados básicos para compartilhamento e busca.

## Sugestões para a próxima etapa

1. Inserir imagens finais otimizadas em WebP/AVIF, com textos alternativos e créditos quando aplicável.
2. Adicionar páginas de estudo de caso com briefing, processo, entregáveis e resultado.
3. Configurar um domínio próprio e um formulário de contato com serviço externo, se necessário.
4. Incluir um currículo em PDF e links para redes profissionais quando estiverem prontos.

## Publicação

O workflow em `.github/workflows/pages.yml` publica o site no GitHub Pages a cada atualização da branch `main`. Em **Settings → Pages**, selecione **GitHub Actions** como fonte caso o GitHub solicite a ativação inicial do Pages.
