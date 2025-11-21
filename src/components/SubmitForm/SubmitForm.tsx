import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
// export default function BasicTextFields() {
//   return (
//     <Box
//       component="form"
//       sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
//       noValidate
//       autoComplete="off"
//     >
//       <TextField id="outlined-basic" label="Outlined" variant="outlined" />
//       <TextField id="filled-basic" label="Filled" variant="filled" />
//       <TextField id="standard-basic" label="Standard" variant="standard" />
//     </Box>
//   );
// }
// export default function ButtonUsage() {
//   return <Button variant="contained">Hello world</Button>;
// }
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));


export default function SubmitForm() {
  return (
    <Box component="form"
      sx={{ flexGrow: 1 }}
      noValidate
      autoComplete="on"
    >
    <Item>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 12 }}>  
          <Stack spacing={2}>
            <TextField id="outlined-basic" label="Product Name" variant="outlined" />
            <TextField id="outlined-basic" label="Warehouse City" variant="outlined" />
          </Stack>
        </Grid>
        <Grid size={{ xs: 6, md: 12, lg: 12 }} 
          direction="row" 
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "strectch",
          }}
        >
          {/* <Stack direction="row" spacing={2}> */}
            <TextField id="outlined-basic" label="Minimum Quantity" variant="outlined" />
            <TextField id="outlined-basic" label="Maximum Quantity" variant="outlined" />
          {/* </Stack> */}
        </Grid>
        <Grid size={{ xs: 6, md: 12 }}> 
          <Stack direction="row" spacing={4}>
            <TextField id="outlined-basic" label="Minimum Price" variant="outlined" />
            <TextField id="outlined-basic" label="Maximum Price" variant="outlined" />
          </Stack>
        </Grid>
        <Grid size={{ xs: 6, md: 8 }}> 
          <Stack direction="row" spacing={2}>
            <Button variant="contained" type="submit">Clear Form</Button>
            <Button variant="contained" type="submit">Search Products</Button>
          </Stack>
        </Grid>
      </Grid>
    </Item>
    </Box>
  );
}
