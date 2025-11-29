import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import PrivateRoutes from './routes/PrivateRoutes';
import Sidebar from './components/layouts/Sidebar';
import { Grid2 } from '@mui/material';

function App() {
  return (
    <>
    <Grid2 container size={12} sx={{display: 'flex', flexDirection: 'row', height: '100vh'}}>

    <Grid2
    size={3}
    sx={{
      height: '100vh'
    }}
    >
      <Sidebar itemList ={PrivateRoutes} />
    </Grid2>
    <Grid2 size={9}>
      <Routes>
        {PrivateRoutes && PrivateRoutes.map((route, index) => (
          <Route 
            key={index} 
            path={route.path} 
            element={route.component}  
          />
        ))}
      </Routes>
    </Grid2>

    </Grid2>
    
    

    </>
  );
}

export default App;
