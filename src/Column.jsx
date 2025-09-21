import React from "react";
import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { Box, Typography } from "@mui/material";
import SortableTask from "./SortableTask";

const Column = ({ id, title, tasks, onTaskClick }) => {
  const { setNodeRef } = useSortable({
    id,
    data: {
      type: "Column",
    },
  });

  return (
    <Box
      ref={setNodeRef}
      sx={{
        margin: 1,
        border: "1px solid lightgrey",
        borderRadius: "4px",
        width: 300,
        minWidth: 300, // Ensure columns don't shrink
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f4f5f7",
      }}
    >
      <Typography
        variant="h6"
        sx={{ padding: 2, textTransform: "uppercase", color: "#5e6c84" }}
      >
        {title}
      </Typography>
      <Box sx={{ padding: 1, flexGrow: 1, minHeight: 100 }}>
        <SortableContext items={tasks.map((t) => t.id)}>
          {tasks.map((task) => (
            <SortableTask key={task.id} task={task} onClick={onTaskClick} />
          ))}
        </SortableContext>
      </Box>
    </Box>
  );
};

export default Column;
