import './App.css';
import { Provider } from "react-redux";
import { BrowserRouter } from 'react-router-dom';
import store from './reducers/store';
import AppRouter from './router/AppRouter';
function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <BrowserRouter>
          <AppRouter/>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
