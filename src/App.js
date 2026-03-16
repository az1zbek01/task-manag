import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import LoadingScreen from './components/LoadingScreen';
import SidebarLayout from './components/SidebarLayout';
import OverviewPage from './pages/OverviewPage';
import TasksPage from './pages/TasksPage';
import UsersPage from './pages/UsersPage';
import useTaskStore from './store/useTaskStore';

function App() {
  const isHydrated = useTaskStore((state) => state.isHydrated);
  const isWorking = useTaskStore((state) => state.isWorking);
  const loadingText = useTaskStore((state) => state.loadingText);
  const [showBootLoading, setShowBootLoading] = useState(true);

  useEffect(() => {
    if (!isHydrated) {
      setShowBootLoading(true);
      return undefined;
    }

    const timer = setTimeout(() => {
      setShowBootLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, [isHydrated]);

  if (!isHydrated || showBootLoading) {
    return <LoadingScreen text="App loading..." fullscreen />;
  }

  return (
    <BrowserRouter>
      {isWorking ? <LoadingScreen text={loadingText} fullscreen /> : null}
      <Routes>
        <Route element={<SidebarLayout />}>
          <Route index element={<Navigate to="/tasks" replace />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/tasks" element={<TasksPage />} />
          <Route path="/users" element={<UsersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
