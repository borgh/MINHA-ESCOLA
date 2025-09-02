# Minha Escola - Sistema de Gestão Escolar

Uma aplicação web completa para gestão escolar, inspirada no aplicativo "Minha Escola" da Google Play Store. Sistema multiusuário com diferentes perfis de acesso e funcionalidades específicas para cada tipo de usuário.

## 🚀 Funcionalidades

### Sistema Multiusuário
- **Super Administrador**: Gerencia múltiplas escolas do sistema
- **Administrador da Escola**: Gerencia usuários e configurações de uma escola específica
- **Professor**: Acesso a turmas, comunicados e planejamento pedagógico
- **Pais/Responsáveis**: Acompanhamento dos filhos, comunicados e calendário
- **Alunos**: Acesso a informações pessoais, comunicados e atividades

### Funcionalidades Principais
- 📚 **Dashboard Personalizado** para cada tipo de usuário
- 👥 **Gestão de Usuários** com controle de permissões
- 📅 **Calendário Escolar** com eventos e atividades
- 🍽️ **Cardápio Escolar** semanal
- 📢 **Sistema de Comunicados** entre escola, pais e alunos
- ⏰ **Linha do Tempo** com histórico de atividades
- 🏫 **Gestão de Múltiplas Escolas** (Super Admin)
- 📊 **Relatórios e Estatísticas**

## 🛠️ Tecnologias Utilizadas

- **React.js** - Framework frontend
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utilitário
- **shadcn/ui** - Biblioteca de componentes UI
- **Lucide React** - Ícones
- **Context API** - Gerenciamento de estado
- **LocalStorage** - Persistência de dados local

## 📱 Design Responsivo

A aplicação foi desenvolvida com abordagem **mobile-first** e é totalmente responsiva:
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🎨 Paleta de Cores

```css
/* Cores principais baseadas no app original */
--primary-blue: #5DADE2;    /* Resumo do dia */
--primary-purple: #BB8FCE;  /* Calendário */
--primary-green: #82E0AA;   /* Cardápio */
--primary-yellow: #F7DC6F;  /* Comunicados */
--primary-red: #F1948A;     /* Linha do tempo */
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou pnpm

### Instalação
```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/MINHA-ESCOLA.git

# Entre no diretório
cd MINHA-ESCOLA

# Instale as dependências
npm install
# ou
pnpm install

# Execute o projeto
npm run dev
# ou
pnpm dev
```

A aplicação estará disponível em `http://localhost:5173`

## 👤 Credenciais de Teste

### Super Administrador
- **Email**: admin@sistema.com
- **Senha**: admin123

### Administrador da Escola
- **Email**: admin@escolaabc.edu.br
- **Senha**: admin123

### Professor
- **Email**: prof.joao@escolaabc.edu.br
- **Senha**: prof123

### Pai/Responsável
- **Email**: joao.pai@email.com
- **Senha**: pai123

### Aluno
- **Email**: pedro.aluno@email.com
- **Senha**: aluno123

## 🏗️ Arquitetura do Sistema

### Isolamento de Dados
- Cada escola possui dados completamente isolados
- Usuários só podem acessar dados de sua escola específica
- Super administrador tem acesso a todas as escolas
- Sistema de permissões granular por tipo de usuário

### Estrutura de Componentes
```
src/
├── components/
│   ├── auth/           # Autenticação e seleção de escola
│   ├── dashboard/      # Dashboard principal
│   └── ui/            # Componentes UI reutilizáveis
├── context/           # Context API para estado global
├── data/             # Dados simulados e funções auxiliares
└── assets/          # Imagens e recursos estáticos
```

## 🔐 Segurança

- Autenticação baseada em JWT (simulado)
- Controle de acesso por roles
- Validação de permissões em todas as operações
- Dados criptografados no armazenamento local
- Isolamento completo entre escolas

## 📊 Dados Simulados

O sistema utiliza dados simulados para demonstração, incluindo:
- 3 escolas cadastradas (2 ativas, 1 inativa)
- Usuários de diferentes tipos para cada escola
- Comunicados, calendário e cardápio de exemplo
- Estatísticas e relatórios simulados

## 🎯 Funcionalidades por Perfil

### Super Administrador
- ✅ Visualizar todas as escolas
- ✅ Selecionar escola para gerenciar
- ✅ Estatísticas globais do sistema
- 🔄 Criar/editar escolas (em desenvolvimento)
- 🔄 Relatórios globais (em desenvolvimento)

### Administrador da Escola
- ✅ Dashboard da escola
- ✅ Estatísticas da escola
- 🔄 Gerenciar usuários (em desenvolvimento)
- 🔄 Configurações da escola (em desenvolvimento)

### Professor
- ✅ Dashboard personalizado
- 🔄 Gerenciar turmas (em desenvolvimento)
- 🔄 Enviar comunicados (em desenvolvimento)

### Pais/Responsáveis
- ✅ Dashboard com informações dos filhos
- ✅ Menu personalizado
- 🔄 Visualizar comunicados (em desenvolvimento)
- 🔄 Acompanhar calendário (em desenvolvimento)

### Alunos
- ✅ Dashboard personalizado
- 🔄 Visualizar notas e frequência (em desenvolvimento)
- 🔄 Acessar comunicados (em desenvolvimento)

## 🚀 Deploy

### Build para Produção
```bash
npm run build
# ou
pnpm build
```

### Deploy Automático
O projeto está configurado para deploy automático em plataformas como:
- Vercel
- Netlify
- GitHub Pages

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

Desenvolvido como uma recriação do aplicativo "Minha Escola" disponível na Google Play Store.

---

⭐ **Se este projeto foi útil para você, considere dar uma estrela!**

