import React, { useState, FormEvent, ChangeEvent } from 'react';
import './App.css';

interface Form {
  title: string;
  description: string;
  priority: string;
}

interface Lista {
  id: number;
  title: string;
  description: string;
  priority: string;
  done: boolean;
}

const App: React.FC = () => {
  const [formData, setFormData] = useState<Form>({
    title: '',
    description: '',
    priority: ''
  });
  const [listas, setListas] = useState<Lista[]>([]);


  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const novaLista: Lista = {
    id: Date.now(),
    title: formData.title,
    description: formData.description,
    priority: formData.priority,
    done: false
  };

     setListas([...listas, novaLista]);

  };
  const handleDelete = (id: number): void => {
     setListas(listas.filter(lista => lista.id !== id));
  };
  
  return (
  <div>
    <form onSubmit={handleSubmit}>
      <header>
        <h1>Formulário</h1>
        <h3>Cadastre uma nova tarefa</h3>

        <div>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Digite o Título..."
          />
        </div>

        <div>
          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descreva a tarefa..."
          />
        </div>

        <div>
          <input
            type="text"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            placeholder="Digite a Prioridade..."
          />
        </div>

        <button type="submit">Cadastrar tarefa</button>

        {listas.map((lista) => (
          <li key={lista.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                checked={lista.done}
                onChange={() => {
                  setListas(listas.map(item =>
                    item.id === lista.id
                      ? { ...item, done: !item.done }
                      : item
                  ));
                }}
              />
              <div>
                <span>Titulo: {lista.title}</span><br />
                <span>Descrição: {lista.description}</span><br />
                <span>Prioridade: {lista.priority}</span> <br />
                <button onClick={() => handleDelete(lista.id)}>Remover</button>
              </div>
            </div>
          </li>
        ))}
      </header>
    </form>
  </div>
);
};

export default App;
