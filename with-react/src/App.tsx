import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { AuthForm } from './components/AuthForm/AuthForm';
import './App.css';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <AuthForm />
      </main>
      <Footer />
    </>
  );
};

export default App;