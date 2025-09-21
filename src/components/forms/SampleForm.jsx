import React from "react";
import { Grid, TextField, Button, Typography, MenuItem, Box } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const SampleForm = ({ task }) => {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h6">Sample Details</Typography>
      </Grid>

      {/* Sample Images Section */}
      <Grid size={12} sx={{ display: "flex", alignItems: "center", gap: 2, mt: 2 }}>
        <Button variant="contained" component="label">
          Upload Sample Images
          <input type="file" multiple hidden />
        </Button>
        {/* Placeholder for Image Preview */}
        <Box sx={{ width: 100, height: 100, border: "1px dashed grey", borderRadius: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "text.secondary" }}>
          <Typography variant="caption">Preview</Typography>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField select label="Uploaded By" fullWidth defaultValue={task.assignee?.name || ""}>
          <MenuItem value="John Doe">John Doe</MenuItem>
          <MenuItem value="Jane Smith">Jane Smith</MenuItem>
        </TextField>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <DatePicker label="Upload Date" sx={{ width: "100%" }} />
      </Grid>

      {/* Approval Section */}
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField select label="Approval Status" fullWidth defaultValue="Pending">
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Approved">Approved</MenuItem>
          <MenuItem value="Changes Requested">Changes Requested</MenuItem>
        </TextField>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <DatePicker label="Sample Approval Date" sx={{ width: "100%" }} />
      </Grid>
    </Grid>
  );
};

export default SampleForm;