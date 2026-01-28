import './App.css';
import UsersList from './screens/users-list/UsersList';

const App = () => {

  const handleClick = () => {
    console.log('Button clicked');
  }

  return (
    <div className="form-container">
      <form className="form">
        <input type="text" className="form-input" placeholder="Enter your name" />
        <input type="email" className="form-input" placeholder="Enter your email" />
        <input type="password" className="form-input" placeholder="Enter your password" />
        <input type="number" className="form-input" placeholder="Enter your phone number" />
        <div className="button-group">
          <button type="button" className="form-button" onClick={handleClick}>
            Click me
          </button>
          <button type="button" className="form-button" onClick={handleClick}>
            Click me 2
          </button>
        </div>
      </form>
      <UsersList />
    </div>
  );
};

export default App;