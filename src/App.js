import './App.css';
import { Container } from 'react-bootstrap';
import Navbar from './COMPONENTS/Navbar';
import MovieList from './COMPONENTS/MovieList';
import CardDetail from './COMPONENTS/CardDetails'
import { BrowserRouter,Route,Routes } from 'react-router-dom';



function App() { 
  return (
   <>
    <div className='font color-body'>
    <Navbar/>
    <Container>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<MovieList/>}/>
      <Route path='/movie/:id' element={<CardDetail/>}/>
    </Routes>
    </BrowserRouter> 
    </Container>
    </div>
   </>
  );
}

export default App;
