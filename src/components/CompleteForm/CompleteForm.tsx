import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import DataTable from '../ItemTable/ItemTable';
import SubmitForm from '../SubmitForm/SubmitForm';

export default function CompleteForm() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={6}>
          <SubmitForm />
        </Grid>
        <Grid size={6}>
          <DataTable />          
        </Grid>
      </Grid>
    </Box>
  );
}
