export const initialData = {
  "column-1": {
    id: "column-1",
    title: "Order",
    tasks: [
      {
        id: "task-1",
        content: "New T-shirt design order",
        taskId: "PROJ-101",
        type: "task",
        priority: "high",
        assignee: {
          id: "user-1",
          name: "John Doe",
          avatarUrl: "https://i.pravatar.cc/150?u=user1",
        },
      },
    ],
  },
  "column-2": {
    id: "column-2",
    title: "Artwork Approval",
    tasks: [
      {
        id: "task-2",
        content: "Finalize logo artwork",
        taskId: "PROJ-102",
        type: "story",
        priority: "high",
        assignee: {
          id: "user-2",
          name: "Jane Smith",
          avatarUrl: "https://i.pravatar.cc/150?u=user2",
        },
      },
    ],
  },
  "column-3": {
    id: "column-3",
    title: "Sample",
    tasks: [],
  },
  "column-4": {
    id: "column-4",
    title: "Production",
    tasks: [
      {
        id: "task-3",
        content: "Start production run for mugs",
        taskId: "PROJ-103",
        type: "task",
        priority: "medium",
        assignee: {
          id: "user-1",
          name: "John Doe",
          avatarUrl: "https://i.pravatar.cc/150?u=user1",
        },
      },
    ],
  },
  "column-5": {
    id: "column-5",
    title: "Freight - International",
    tasks: [],
  },
  "column-6": {
    id: "column-6",
    title: "Local Freight",
    tasks: [],
  },
  "column-7": {
    id: "column-7",
    title: "Completed",
    tasks: [
      {
        id: "task-4",
        content: "Initial client meeting notes",
        taskId: "PROJ-104",
        type: "task",
        priority: "low",
        assignee: null, // Unassigned
      },
    ],
  },
};
