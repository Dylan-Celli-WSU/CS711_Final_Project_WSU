import Grid from '@mui/material/Grid';
import DataTable from '../ItemTable/ItemTable';
import SubmitForm from '../SubmitForm/SubmitForm';

export default function CompleteForm() {
  return (
      <Grid container spacing={2} justifyContent='center'>
        <Grid> <SubmitForm/> </Grid>
        <Grid> <DataTable /> </Grid>    
      </Grid>
  );
}
