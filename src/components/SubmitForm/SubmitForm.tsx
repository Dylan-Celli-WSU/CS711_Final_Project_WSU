import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import './SubmitForm.scss';
import { useState } from 'react';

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
  const [productName, setProductName] = useState('');
  const [warehouseCity, setWarehouseCity] = useState('');
  const [minQuality, setMinQuality] = useState('');
  const [maxQuality, setMaxQuality] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');


  const onClearForm = () => {
    setProductName('');
    setWarehouseCity('');
    setMinQuality('');
    setMaxQuality('');
    setMinPrice('');
    setMaxPrice('');
  }

  const isNumber = (value: string) => {
    return !isNaN(parseInt(value));
  }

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
              <TextField id="product-name" className="input-field" label="Product Name" variant="outlined"
                value={productName}
                onChange={(e) => setProductName(e.target.value)} />
              <TextField id="warehouse-city" className="input-field" label="Warehouse City" variant="outlined"
                value={warehouseCity}
                onChange={(e) => setWarehouseCity(e.target.value)} />
            </Stack>
          </Grid>
          {/* Two-column layout: left column = min-price + min-quantity, right column = max-price + max-quantity */}
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              alignItems: 'start',
            }}
          >
            <Box>
              <Stack spacing={2}>
                <TextField
                  id="max-price"
                  className="input-field"
                  label="Maximum Price"
                  variant="outlined"
                  type="number" 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
                <TextField
                  id="max-quantity"
                  className="input-field"
                  label="Maximum Quantity"
                  variant="outlined"
                  type="number"
                  value={maxQuality}
                  onChange={(e) => setMaxQuality(e.target.value)}
                />
              </Stack>
            </Box>

            <Box>
              <Stack spacing={2}>
                <TextField
                  id="min-price"
                  className="input-field"
                  label="Minimum Price"
                  variant="outlined"
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <TextField
                  id="min-quantity"
                  className="input-field"
                  label="Minimum Quantity"
                  variant="outlined"
                  type="number"
                  value={minQuality}
                  onChange={(e) => setMinQuality(e.target.value)}
                />
              </Stack>
            </Box>

            
          </Box>
          <Grid size={{ xs: 6, md: 8 }}>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" type="button" onClick={onClearForm}>Clear Form</Button>
              <Button variant="contained" type="submit">Search Products</Button>
            </Stack>
          </Grid>
        </Grid>
      </Item>
    </Box>
  );
}
