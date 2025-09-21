// Task.jsx (New File)
import React from "react";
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

// A simple, non-sortable Task component for the DragOverlay
const Task = ({ task }) => {
  return (
    <Card
      sx={{
        p: 1.5,
        backgroundColor: "white",
        borderRadius: "8px", // Rounded corners
        boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)",
        "&:hover": {
          backgroundColor: "#F3F4F6", // Light grey on hover
        },
      }}
    >
      <CardContent sx={{ p: "0 !important", display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Typography variant="body2" sx={{ wordBreak: "break-word" }}>
          {task.content}
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            {typeIcons[task.type]}
            {priorityIcons[task.priority]}
            <Typography variant="caption" color="text.secondary">
              {task.taskId}
            </Typography>
          </Box>
          {task.assignee ? (
            <Avatar
              alt={task.assignee.name}
              src={task.assignee.avatarUrl}
              sx={{ width: 24, height: 24 }}
            />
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

export default Task;
