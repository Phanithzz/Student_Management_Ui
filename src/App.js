import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import PrivateRoutes from './routes/PrivateRoutes';

function App() {
  return (
    <>
    <Routes>
      {PrivateRoutes && PrivateRoutes.map((route, index) => (
        <Route 
          key={index} 
          path={route.path} 
          element={route.component}  
        />
      ))}
    </Routes>

    </>
  );
}

export default App;
