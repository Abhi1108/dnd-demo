import React from "react";
import { TextField } from "@mui/material";

const GenericForm = ({ task }) => {
  return (
    <TextField
      label="Description"
      multiline
      rows={4}
      defaultValue={`This is a placeholder for the task description. You can add more details about ${task.content} here.`}
      variant="outlined"
      fullWidth
    />
  );
};

export default GenericForm;