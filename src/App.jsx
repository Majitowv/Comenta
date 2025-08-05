import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from './assets/components/layout/header/Header';
import TodoList from './assets/components/ui/TodoProduct/TodoList';
import DoneList from './assets/components/pages/Done/DoneList';
import Admin from './assets/components/pages/Admin/Admin';
import './App.scss';

const App = () => {
  const routes = [
    { id: 1, path: "/", element: <TodoList /> },
    { id: 2, path: "/done", element: <DoneList /> },
    { id: 3, path: "/admin", element: <Admin /> },
  ];

  return (
    <div className="App">
      <Header />
      <Routes>
        {routes.map((el) => (
          <Route key={el.id} path={el.path} element={el.element} />
        ))}
      </Routes>
    </div>
  );
};

export default App;
