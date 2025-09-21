import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, Typography, Box, Avatar } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArticleIcon from "@mui/icons-material/Article"; // Story
import TaskAltIcon from "@mui/icons-material/TaskAlt"; // Task

const typeIcons = {
  story: <ArticleIcon sx={{ color: "green", fontSize: 16 }} />,
  task: <TaskAltIcon sx={{ color: "blue", fontSize: 16 }} />,
};

const priorityIcons = {
  high: <ArrowUpwardIcon sx={{ color: "red", fontSize: 16 }} />,
  medium: <ArrowUpwardIcon sx={{ color: "orange", fontSize: 16 }} />,
  low: <ArrowDownwardIcon sx={{ color: "green", fontSize: 16 }} />,
};

const SortableTask = ({ task, onClick }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: "grab",
  };

  // A custom pointer down handler to detect clicks without starting a drag
  const handlePointerDown = (event) => {
    // Check if it's a simple click (not a drag initiation)
    // We check for a small movement threshold to account for minor mouse jitter.
    const startX = event.clientX;
    const startY = event.clientY;

    const handlePointerUp = (upEvent) => {
      const endX = upEvent.clientX;
      const endY = upEvent.clientY;
      if (Math.abs(startX - endX) < 5 && Math.abs(startY - endY) < 5) {
        // console.log("card is clicked");
        onClick(task);
      }
      window.removeEventListener("pointerup", handlePointerUp);
    }

    window.addEventListener("pointerup", handlePointerUp, { once: true });

    // Pass the event to the original dnd-kit listener
    if (listeners && listeners.onPointerDown) {
      listeners.onPointerDown(event);
    }
  };

  const customListeners = { ...listeners, onPointerDown: handlePointerDown };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...customListeners}
      {...attributes}
      sx={{
        p: 1.5,
        mb: 1,
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
        "&:hover": {
          backgroundColor: "#F3F4F6",
        },
      }}
    >
      <CardContent sx={{ p: "0 !important", display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Typography variant="body2" sx={{ wordBreak: "break-word" }}>
          {task.content}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {typeIcons[task.type]}
            {priorityIcons[task.priority]}
            <Typography variant="caption" color="text.secondary">
              {task.taskId}
            </Typography>
          </Box>
          {task.assignee ? (
            <Avatar alt={task.assignee.name} src={task.assignee.avatarUrl} sx={{ width: 24, height: 24 }} />
          ) : (
            <Avatar sx={{ width: 24, height: 24, bgcolor: "grey.300" }}>
              <Typography variant="caption">?</Typography>
            </Avatar>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default SortableTask;
