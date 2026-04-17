let tasks = [];

const taskResolver = {
  Query: {
    tasks: () => tasks,
  },
  Mutation: {
    addTask: (_, { title, description, completed }) => {
      const task = {
        id: String(tasks.length + 1),
        title,
        description,
        completed,
      };
      tasks.push(task);
      return task;
      
    },
    completeTask: (_, { id }) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
          task.completed = true;
          return task;
        }
        return null;
      },
      deleteTask: (_, { id }) => {
        const index = tasks.findIndex(t => t.id === id);
        if (index !== -1) {
          const deleted = tasks[index];
          tasks.splice(index, 1);
          return deleted;
        }
        return null;
      },
      addTask: (_, { title, description, completed, duration }) => {
        const task = {
          id: String(tasks.length + 1),
          title,
          description,
          completed,
          duration,
        };
        tasks.push(task);
        return task;
      },
      changeDescription: (_, { id, description }) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
          task.description = description;
          return task;
        }
        return null;
      },
  },
};

module.exports = taskResolver;
