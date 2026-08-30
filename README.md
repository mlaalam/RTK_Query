# RTK Query Todo List Challenge

A simple **Todo List application** created to practice and understand **Redux Toolkit Query (RTK Query)**.

## 🎯 Challenge Goal

The goal of this challenge is to learn how to use RTK Query for API communication inside a React application.

The project focuses on understanding:

* Queries
* Mutations
* API slices
* Redux Store configuration
* Fetching data
* Creating todos
* Updating todos
* Deleting todos
* Cache management

## 🛠️ Technologies

* React.js
* JavaScript / JSX
* Redux Toolkit
* RTK Query
* CSS / Tailwind CSS

## ✨ Features

* Display all todos
* Add a new todo
* Update a todo
* Mark a todo as completed
* Delete a todo
* Loading state
* Error handling
* Automatic data refetching with RTK Query

## 📁 Project Structure

```text
src/
│
├── app/
│   ├── services/
│   │   └── postApi.js
│   │
│   └── store.js 
│
├── components/
│   ├── PostForm.jsx
│   ├── PostItem.jsx
│   └── PostList.jsx
│
├── App.jsx
└── main.jsx
```

## 🚀 Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Go to the project folder:

```bash
cd rtk-query-todo
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

## 📚 What I Practiced

Through this challenge, I practiced how RTK Query works with a React application.

The basic flow is:

```text
React Component
      ↓
RTK Query Hook
      ↓
RTK Query API Slice
      ↓
REST API
      ↓
RTK Query Cache
      ↓
React Component
```

Example RTK Query hooks:

```javascript
useGetTodosQuery()
useAddTodoMutation()
useUpdateTodoMutation()
useDeleteTodoMutation()
```

## 🧠 Purpose

This project is a learning challenge before using RTK Query in larger full-stack applications.

The main objective is to understand the RTK Query architecture and CRUD operations through a simple Todo List.

## 👨‍💻 Author

**Mouad Laalam**

Full Stack Developer — Laravel & React.js
