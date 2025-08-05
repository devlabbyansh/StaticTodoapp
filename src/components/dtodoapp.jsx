import "../style/todo.css";

const Dtodoapp = ({Todotask}) => {
    const data = [
        {id:1, task : "task one"},
        {id:2, task : "task second"},
    ];

    return (
      <>
        <h1>TODO LIST</h1>
        <ul>
          {data.map((todo) => (
            <li key={todo.id}>{todo.task}</li>
          ))
          }
        </ul>

        <h1>Todo using Prompt</h1>
        <ul>
          {
            Todotask.map((t) => (
              <li key={t.id}>{t.task}</li>
            ))
          }
        </ul>
      </>
    );
};

export default Dtodoapp;