import DialogContent from '@mui/material/DialogContent';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Car } from '../types';

type DialogFormProps = {
  car: Car;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  errorMsg?: string;
};

function CarDialogContent({ car, handleChange, errorMsg }: DialogFormProps) {
  const blockNonIntKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (['e', 'E', '+', '-', '.'].includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <DialogContent sx={{ pt: 1 }}>
      <Stack spacing={2} sx={{ mt: 1, minWidth: 320 }}>
        <TextField
          label="Brand"
          name="brand"
          value={car.brand}
          onChange={handleChange}
          size="small"
          fullWidth
          required
        />
        <TextField
          label="Model"
          name="model"
          value={car.model}
          onChange={handleChange}
          size="small"
          fullWidth
          required
        />
        <TextField
          label="Color"
          name="color"
          value={car.color}
          onChange={handleChange}
          size="small"
          fullWidth
          required
        />
        <TextField
          label="Year"
          name="year"
          type="number"
          value={car.year}
          onChange={handleChange}
          onKeyDown={blockNonIntKeys}
          slotProps={{ htmlInput: { min: 0, step: 1 } }}
          size="small"
          fullWidth
          required
        />
        <TextField
          label="Reg.nr."
          name="registerNumber"
          value={car.registerNumber}
          onChange={handleChange}
          size="small"
          fullWidth
          required
        />
        <TextField
          label="Price"
          name="price"
          type="number"
          value={car.price}
          onChange={handleChange}
          onKeyDown={blockNonIntKeys}
          slotProps={{ htmlInput: { min: 0, step: 1 } }}
          size="small"
          fullWidth
          required
        />
        {errorMsg && (
          <Typography color="error" variant="body2">
            {errorMsg}
          </Typography>
        )}
      </Stack>
    </DialogContent>
  );
}

export default CarDialogContent;