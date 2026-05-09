# CinePink - Catálogo de Filmes

Um aplicativo moderno de catálogo de filmes desenvolvido com **React Native** e **Expo**, consumindo a API do **TMDB**. O projeto apresenta uma interface personalizada e funcionalidades completas de persistência local.

---

## Funcionalidades Implementadas

Conforme solicitado no documento do desafio, o app entrega:

* **Tela Home:** Listagem de filmes populares com paginação infinita (Infinite Scroll).
* **Busca em Tempo Real:** Barra de pesquisa com lógica de *debounce* para otimizar as chamadas à API e evitar requisições desnecessárias.
* **Tela de Detalhes:** Informações detalhadas sobre o filme, incluindo Sinopse, Elenco Principal, Avaliação, Duração e Ano de lançamento.
* **Sistema de Favoritos:** Implementação de botão para favoritar/desfavoritar com persistência de dados.
* **Persistência Local:** Uso de **AsyncStorage** para garantir que os filmes favoritos permaneçam salvos mesmo após fechar o aplicativo.
* **Tela de Favoritos:** Listagem exclusiva de filmes salvos pelo usuário, permitindo o gerenciamento (remoção) e funcionamento offline.
* **Modo Escuro:** Interface adaptativa que respeita as configurações do sistema.

---

## Tecnologias Utilizadas

* **React Native & Expo Router:** Estrutura de navegação moderna baseada em sistema de arquivos.
* **TypeScript:** Utilizado para garantir a tipagem forte e maior segurança no desenvolvimento.
* **Axios:** Cliente HTTP para consumo eficiente da API do TMDB.
* **AsyncStorage:** Solução de armazenamento local para persistência dos favoritos.
* **Expo Linear Gradient & Vector Icons:** Utilizados para o refinamento visual e iconografia do projeto.

---

## Desafios 

Nesse projeto eu tive alguns obsáculos.

1.  **Limitação de Hardware:** O desenvolvimento foi realizado em uma máquina com **pouca memória RAM disponível**. Isso exigiu uma gestão rigorosa do ambiente de desenvolvimento, optando por execuções mais leves e limpezas constantes de cache para manter o VS Code e o Expo rodando sem interrupções.
2.  **Dificuldades com Git/GitHub:** Devido a problemas de ambiente no sistema operacional, a autenticação direta pelo terminal apresentou falhas recorrentes. Superei esse problema utilizando o **Git Bash** para comandos específicos e realizando uploads organizados via interface web para garantir que nenhum arquivo essencial (como o `package.json`) fosse perdido.
3.  **Sincronização de Estado:** Um dos maiores desafios foi garantir que, ao favoritar um filme na tela de detalhes e voltar para a lista, a mudança fosse refletida imediatamente. Resolvi isso utilizando o hook `useFocusEffect` do React Navigation, que garante a atualização dos dados toda vez que a tela ganha foco.

---

### 💡 Decisões Técnicas
Optei pelo **Expo** pela agilidade no prototipagem e pela facilidade de testar em dispositivos físicos via Expo Go. A arquitetura de pastas foi organizada em `api`, `services`, `components` e `app` para separar claramente as responsabilidades de busca de dados, armazenamento local e interface de usuário.

---
**Desenvolvido por Maluu** 💖