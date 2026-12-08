# ReservaLab

Sistema web para gerenciamento de reservas de laboratórios, desenvolvido com Django REST Framework no backend e Next.js no frontend.

## Tecnologias utilizadas

- Python
- Django
- Django REST Framework
- JavaScript
- Next.js
- React
- Tailwind CSS

## Funcionalidades

- Listagem dos laboratórios disponíveis.
- Visualização dos detalhes de cada laboratório.
- Cadastro de reservas.
- Edição e exclusão de reservas.
- Validação de conflitos de horários.
- Impedimento de reservas em datas passadas.
- Filtro de reservas por laboratório e data.
- Exibição de mensagens de erro e validação.

## Funcionalidades adicionais

- **Visão semanal:** exibição da agenda em uma grade com dias da semana e horários, utilizando CSS Grid do Tailwind CSS.
- **Modo escuro:** opção para alternar entre os temas claro e escuro, utilizando as variantes `dark:` do Tailwind CSS.

## Como executar o projeto

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Python
- Node.js e npm
- Git

### 1. Backend — Django

Abra um terminal e entre na pasta do backend:

```bash
cd backend
```

Crie o ambiente virtual:

```bash
python -m venv .venv
```

Ative o ambiente virtual no Windows (PowerShell):

```powershell
.venv\Scripts\Activate.ps1
```

Instale as dependências:

```bash
pip install -r requirements.txt
```

Execute as migrações do banco de dados:

```bash
python manage.py migrate
```

Se necessário, carregue os dados iniciais do projeto:

```bash
python manage.py loaddata nome_da_fixture.json
```

Inicie o servidor Django:

```bash
python manage.py runserver
```

O backend estará disponível em:

http://127.0.0.1:8000/

### 2. Frontend — Next.js

Abra outro terminal e entre na pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

O frontend estará disponível em:

http://localhost:3000/

## Estrutura do projeto

```text
reservalab/
├── backend/
│   ├── manage.py
│   └── ...
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   └── ...
│
└── README.md
```

## Observações

- É necessário manter o backend e o frontend em execução simultaneamente.
- O ambiente virtual do Python deve estar ativado para executar os comandos do backend.
- O frontend utiliza a API disponibilizada pelo backend Django.
