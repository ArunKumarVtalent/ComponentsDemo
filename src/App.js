import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Comp1 from './components/Comp1';
import Comp2 from './components/Comp2';
import Comp3 from './components/Comp3';

function App() {
  return (
    <div>
      <h1 className="text-center text-primary">Component Demo</h1>
      <p className="text-center text-secondary">This is a simple React application to demonstrate components.</p>
      <hr/>
      <div className='row'>
        <div className='col-md-6'>
          <Comp1 />
        </div>
        <div className='col-md-6'>
          <Comp2 />
        </div>
      </div>
      <hr/>
      <div className='row'>
        <div className='col-md-12'>
          <Comp3 />
        </div>
      </div>
    </div>
  );
}

export default App;
