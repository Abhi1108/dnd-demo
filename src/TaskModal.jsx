import React from "react";
import { Dialog, DialogTitle, DialogContent, Typography, IconButton, Box, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import OrderForm from "./components/forms/OrderForm";
import ArtworkApprovalForm from "./components/forms/ArtworkApprovalForm";
import GenericForm from "./components/forms/GenericForm";
import SampleForm from "./components/forms/SampleForm";

const formMapping = {
  Order: OrderForm,
  "Artwork Approval": ArtworkApprovalForm,
  Sample: SampleForm,
  // Add other specific forms here, e.g., Production: ProductionForm
};

const TaskModal = ({ open, onClose, task, column }) => {
  if (!task) return null;

  const SpecificForm = formMapping[column?.title] || GenericForm;

  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="md">
      <DialogTitle sx={{ m: 0, p: 2, display: "flex", alignItems: "center", gap: 1 }}>
        <Typography variant="h6" component="div">
          {task.content}
        </Typography>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 3 }}>
        <Box component="form" noValidate autoComplete="off" sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <SpecificForm task={task} />
          </LocalizationProvider>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, pt: 1 }}>
            <Button onClick={onClose}>Cancel</Button>
            <Button variant="contained" onClick={onClose}>Save</Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default TaskModal;
