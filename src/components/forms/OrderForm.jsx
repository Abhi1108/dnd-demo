import React from "react";
import { Grid, TextField, Button, Typography, MenuItem, InputAdornment } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const OrderForm = ({ task }) => {
  return (
    <Grid container spacing={3}>
      {/* Client Section */}
      <Grid size={12}>
        <Typography variant="h6">Client Details</Typography>
      </Grid>
      <Grid size={6}><TextField label="Client Name" fullWidth /></Grid>
      <Grid size={6}><TextField label="Company Name" fullWidth /></Grid>
      <Grid size={6}><TextField label="Email" type="email" fullWidth /></Grid>
      <Grid size={6}><TextField label="Phone Number" type="tel" fullWidth /></Grid>
      <Grid size={12}>
        <Button variant="outlined" component="label">
          Upload Client Logo
          <input type="file" hidden />
        </Button>
      </Grid>

      {/* Job Details Section */}
      <Grid size={12} sx={{ mt: 2 }}>
        <Typography variant="h6">Job Details</Typography>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField select label="Job Stage" defaultValue="Quoting" fullWidth>
          <MenuItem value="Quoting">Quoting</MenuItem>
          <MenuItem value="Confirmed">Confirmed</MenuItem>
          <MenuItem value="In-progress">In-progress</MenuItem>
        </TextField>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <DatePicker label="Date Received" sx={{ width: "100%" }} />
      </Grid>
      <Grid size={12}>
        <TextField label="Job Summary" multiline rows={2} fullWidth defaultValue={task.content} />
      </Grid>
      <Grid size={12}>
        <TextField label="Description" multiline rows={4} fullWidth />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <TextField label="Quantity" type="number" fullWidth />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <TextField
          label="Price"
          type="number"
          fullWidth
          InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <TextField select label="Shipping Method" defaultValue="Air" fullWidth>
          <MenuItem value="Air">Air</MenuItem>
          <MenuItem value="Sea">Sea</MenuItem>
          <MenuItem value="Local">Local</MenuItem>
        </TextField>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <DatePicker label="Required Date" sx={{ width: "100%" }} />
      </Grid>
    </Grid>
  );
};

export default OrderForm;