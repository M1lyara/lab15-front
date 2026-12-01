import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import { Car } from '../types';
import { addCar } from '../api/carapi';
import CarDialogContent from './CarDialogContent';

type CarFormState = Omit<Car, 'year' | 'price'> & {
  year: number | '';
  price: number | '';
};

const emptyCar: CarFormState = {
  brand: '',
  model: '',
  color: '',
  registerNumber: '',
  year: '',
  price: '',
};

function AddCar() {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<CarFormState>(emptyCar);
  const [errorMsg, setErrorMsg] = useState('');

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: addCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
    },
    onError: (err) => {
      console.error(err);
    },
  });

  const handleClickOpen = () => {
    setErrorMsg('');
    setOpen(true);
  };

  const handleClose = () => {
    setErrorMsg('');
    setOpen(false);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    if (name === 'year' || name === 'price') {
      // Разрешаем только пустую строку или целые положительные цифры
      if (value === '') {
        setCar({ ...car, [name]: '' });
        return;
      }
      if (/^\d+$/.test(value)) {
        setCar({ ...car, [name]: Number(value) });
      }
      return;
    }

    setCar({ ...car, [name]: value });
  };

  const isFormValid =
    car.brand.trim() !== '' &&
    car.model.trim() !== '' &&
    car.color.trim() !== '' &&
    car.registerNumber.trim() !== '' &&
    car.year !== '' &&
    car.price !== '';

  const handleSave = () => {
    if (!isFormValid) {
      setErrorMsg('Заполни все поля (год и цена — только целые числа)');
      return;
    }

    const payload: Car = {
      brand: car.brand.trim(),
      model: car.model.trim(),
      color: car.color.trim(),
      registerNumber: car.registerNumber.trim(),
      year: Number(car.year),
      price: Number(car.price),
    };

    mutate(payload);
    setCar(emptyCar);
    setErrorMsg('');
    handleClose();
  };

  return (
    <>
      <Button variant="contained" onClick={handleClickOpen} sx={{ mt: 2, mb: 2 }}>
        New Car
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New car</DialogTitle>
        <CarDialogContent
          car={car as unknown as Car}
          handleChange={handleChange}
          errorMsg={errorMsg}
        />
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={!isFormValid}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddCar;