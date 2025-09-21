// Board.jsx (Final Version)
import React, { useState } from "react";
import { DndContext, closestCorners, PointerSensor, useSensor, useSensors, DragOverlay } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Box } from "@mui/material";

import { initialData } from "./initial-data";
import Column from "./Column";
import Task from "./Task"; // The simple Task component for the overlay
import TaskModal from "./TaskModal";

const Board = () => {
  const [columns, setColumns] = useState(initialData);
  const [activeTask, setActiveTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState({ task: null, column: null });

  const sensors = useSensors(useSensor(PointerSensor));

  const handleTaskClick = (task, columnId) => {
    const column = columns[columnId];
    setSelectedItem({ task, column });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem({ task: null, column: null });
  };

  const findColumn = (taskId) => {
    if (!taskId) return null;
    const columnId = Object.keys(columns).find((key) => columns[key].tasks.some((task) => task.id === taskId));
    return columnId ? columns[columnId] : null;
  };

  const handleDragStart = (event) => {
    const { active } = event;
    const { data } = active;
    if (data.current?.type === "Task") {
      setActiveTask(data.current.task);
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;
    if (active.id === over.id) return;

    const activeId = active.id;
    const overId = over.id;

    const activeColumnId = findColumn(activeId)?.id;
    const overColumnId = over.data.current?.type === "Column" ? overId : findColumn(overId)?.id;

    if (!activeColumnId || !overColumnId) return;

    if (activeColumnId === overColumnId) {
      // Reordering within the same column
      setColumns((prev) => {
        const columnTasks = prev[activeColumnId].tasks;
        const oldIndex = columnTasks.findIndex((t) => t.id === activeId);
        const newIndex = columnTasks.findIndex((t) => t.id === overId);
        const newTasks = arrayMove(columnTasks, oldIndex, newIndex);
        return {
          ...prev,
          [activeColumnId]: {
            ...prev[activeColumnId],
            tasks: newTasks,
          },
        };
      });
    } else {
      // Moving to a different column
      setColumns((prev) => {
        const sourceTasks = [...prev[activeColumnId].tasks];
        const destTasks = [...prev[overColumnId].tasks];

        const activeIndex = sourceTasks.findIndex((t) => t.id === activeId);
        const [movedTask] = sourceTasks.splice(activeIndex, 1);

        const overIndex = destTasks.findIndex((t) => t.id === overId);
        // If dropping on a task, insert before it. If dropping on a column, add to the end.
        const newIndex = overIndex !== -1 ? overIndex : destTasks.length;
        destTasks.splice(newIndex, 0, movedTask);

        return {
          ...prev,
          [activeColumnId]: {
            ...prev[activeColumnId],
            tasks: sourceTasks,
          },
          [overColumnId]: {
            ...prev[overColumnId],
            tasks: destTasks,
          },
        };
      });
    }
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <Box className="board-container">
          {Object.values(columns).map(({ id, title, tasks }) => (
            <Column key={id} id={id} title={title} tasks={tasks} onTaskClick={(task) => handleTaskClick(task, id)} />
          ))}
        </Box>
        <DragOverlay>{activeTask ? <Task task={activeTask} /> : null}</DragOverlay>
      </DndContext>
      <TaskModal open={isModalOpen} onClose={handleCloseModal} task={selectedItem.task} column={selectedItem.column} />
    </>
  );
};

export default Board;
