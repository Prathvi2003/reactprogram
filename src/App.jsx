import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import HomeView from './pages/HomeView';
import Question1View from './pages/Question1View';
import Question2View from './pages/Question2View';
import Question3View from './pages/Question3View';
import Question4View from './pages/Question4View';

const QUESTION_LIST = [
  {
    id: 'question1',
    shortLabel: 'Q1: Props',
    title: 'Question 1 - Props and Default Properties',
  },
  {
    id: 'question2',
    shortLabel: 'Q2: Counter',
    title: 'Question 2 - Counter Application',
  },
  {
    id: 'question3',
    shortLabel: 'Q3: Password',
    title: 'Question 3 - Password Checking',
  },
  {
    id: 'question4',
    shortLabel: 'Q4: IPL Teams',
    title: 'Question 4 - IPL Teams and Players',
  },
];

const NAV_ITEMS = [
  { id: 'home', shortLabel: 'Home' },
  ...QUESTION_LIST,
];

function App() {
  const [activePage, setActivePage] = useState('home');

  const goHome = () => setActivePage('home');

  const pageContent = {
    home: <HomeView questions={QUESTION_LIST} onSelectPage={setActivePage} />,
    question1: <Question1View onBack={goHome} />,
    question2: <Question2View onBack={goHome} />,
    question3: <Question3View onBack={goHome} />,
    question4: <Question4View onBack={goHome} />,
  };

  return (
    <div className="app-shell">
      <Navbar
        navItems={NAV_ITEMS}
        activePage={activePage}
        onSelectPage={setActivePage}
      />

      <main className="page-wrapper">{pageContent[activePage]}</main>
    </div>
  );
}

export default App;
