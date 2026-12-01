import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DataGrid, GridColDef, GridCellParams } from '@mui/x-data-grid';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Snackbar from '@mui/material/Snackbar';
import DeleteIcon from '@mui/icons-material/Delete';
import { getCars, deleteCar } from '../api/carapi';
import AddCar from './AddCar';
import EditCar from './EditCar';

type CarlistProps = {
  logout?: () => void;
};

function Carlist({ logout }: CarlistProps) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const isAdmin = sessionStorage.getItem('role') === 'ADMIN';

  const { data, error, isSuccess } = useQuery({
    queryKey: ['cars'],
    queryFn: getCars,
  });

  const { mutate } = useMutation({
    mutationFn: deleteCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cars'] });
      setOpen(true);
    },
    onError: (err) => {
      console.error(err);
    },
  });

  const columns: GridColDef[] = [
    { field: 'brand', headerName: 'Brand', width: 200 },
    { field: 'model', headerName: 'Model', width: 200 },
    { field: 'color', headerName: 'Color', width: 200 },
    { field: 'registerNumber', headerName: 'Reg.nr.', width: 150 },
    { field: 'year', headerName: 'Year', width: 150 },
    { field: 'price', headerName: 'Price', width: 150 },
    ...(isAdmin
      ? ([
          {
            field: 'edit',
            headerName: '',
            width: 90,
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            renderCell: (params: GridCellParams) => <EditCar cardata={params.row} />,
          },
          {
            field: 'delete',
            headerName: '',
            width: 90,
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            renderCell: (params: GridCellParams) => (
              <IconButton
                aria-label="delete"
                size="small"
                onClick={() => {
                  if (
                    window.confirm(
                      `Are you sure you want to delete ${params.row.brand} ${params.row.model}?`
                    )
                  ) {
                    const deleteUrl =
                      params.row._links?.self?.href || params.row._links?.car?.href;
                    if (deleteUrl) {
                      mutate(deleteUrl);
                    }
                  }
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            ),
          },
        ] as GridColDef[])
      : []),
  ];

  if (error) {
    return <span>Error when fetching cars...</span>;
  }

  if (!isSuccess) {
    return <span>Loading...</span>;
  }

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '16px',
          marginBottom: '16px',
          width: '100%',
        }}
      >
        {isAdmin ? <AddCar /> : <div />}
        <Button onClick={logout}>Log out</Button>
      </div>
      <DataGrid
        rows={data}
        columns={columns}
        disableRowSelectionOnClick
        getRowId={(row) => row._links.self.href}
        showToolbar
        sx={{
          '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within, & .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within': {
            outline: 'none',
          },
        }}
      />
      <Snackbar
        open={open}
        autoHideDuration={2000}
        onClose={() => setOpen(false)}
        message="Car deleted"
      />
    </>
  );
}

export default Carlist;