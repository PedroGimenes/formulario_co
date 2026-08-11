import React, { useState, FormEvent, ChangeEvent } from 'react';

interface Form {
  title: string;
  description: string;
  priority: string;
}

const App: React.FC = () => {
  const [formData, setFormData] = useState<Form>({
    title: '',
    description: '',
    priority: ''
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log('Dados do formulário:', formData);
  };

  return (
    <div className="App">
      <form onSubmit={handleSubmit}>
        <header className="App-header">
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
            <textarea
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
        </header>
      </form>
    </div>
  );
};

export default App;
