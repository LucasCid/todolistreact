import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  getDocs, 
  query, 
  where, 
  onSnapshot,
  writeBatch 
} from 'firebase/firestore';
import { auth, db } from './firebase/config';
import DateDisplay from './components/DateDisplay';
import Weather from './components/Weather';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Login from './components/Login';
import UserHeader from './components/UserHeader';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Observar cambios en la autenticación
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setLoading(false);
      
      if (user) {
        // Cargar tareas del usuario desde Firestore
        loadUserTasks(user.uid);
      } else {
        // Si no hay usuario, limpiar las tareas
        setTasks([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const loadUserTasks = (userId) => {
    const tasksRef = collection(db, 'tasks');
    const q = query(tasksRef, where('userId', '==', userId));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const userTasks = [];
      querySnapshot.forEach((doc) => {
        userTasks.push({ id: doc.id, ...doc.data() });
      });
      // Solo ordenar por fecha de creación, mantener orden original
      const sortedTasks = userTasks.sort((a, b) => {
        // Si tienen order definido, usar ese orden
        if (a.order !== undefined && b.order !== undefined) {
          return a.order - b.order;
        }
        // Si no, ordenar por fecha de creación (más reciente primero)
        return new Date(a.createdAt?.toDate() || 0) - new Date(b.createdAt?.toDate() || 0);
      });
      setTasks(sortedTasks);
    });

    return unsubscribe;
  };

  const addTask = async (taskText) => {
    if (!taskText.trim() || !user) return;

    const newTask = {
      text: taskText,
      done: false,
      userId: user.uid,
      createdAt: new Date(),
      order: Date.now() // Para mantener orden
    };

    try {
      const tasksRef = collection(db, 'tasks');
      await setDoc(doc(tasksRef), newTask);
    } catch (error) {
      console.error('Error al agregar tarea:', error);
      alert('Error al agregar la tarea');
    }
  };

  const toggleTask = async (taskId) => {
    if (!user) return;

    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    try {
      const taskRef = doc(db, 'tasks', taskId);
      await setDoc(taskRef, { done: !task.done }, { merge: true });
    } catch (error) {
      console.error('Error al actualizar tarea:', error);
      alert('Error al actualizar la tarea');
    }
  };

  // FUNCIÓN CORREGIDA: Eliminar tareas completadas
  const deleteCompletedTasks = async () => {
    if (!user) return;

    const completedTasks = tasks.filter(task => task.done);
    
    if (completedTasks.length === 0) {
      alert('No hay tareas completadas para eliminar');
      return;
    }

    // if (!window.confirm(`¿Estás seguro de eliminar ${completedTasks.length} tarea(s) completada(s)?`)) {
    //   return;
    // }

    try {
      // Usar batch para eliminar múltiples documentos
      const batch = writeBatch(db);
      
      completedTasks.forEach(task => {
        const taskRef = doc(db, 'tasks', task.id);
        batch.delete(taskRef);
      });

      await batch.commit();
      console.log(`${completedTasks.length} tareas eliminadas exitosamente`);
    } catch (error) {
      console.error('Error al eliminar tareas:', error);
      alert('Error al eliminar las tareas completadas');
    }
  };

  // FUNCIÓN CORREGIDA: Ordenar tareas
  const orderTasks = async () => {
    if (!user || tasks.length === 0) return;

    try {
      // Ordenar localmente primero
      const todoTasks = tasks.filter(task => !task.done);
      const doneTasks = tasks.filter(task => task.done);
      const orderedTasks = [...todoTasks, ...doneTasks];

      // Actualizar el orden en Firebase
      const batch = writeBatch(db);
      
      orderedTasks.forEach((task, index) => {
        const taskRef = doc(db, 'tasks', task.id);
        batch.update(taskRef, { order: index });
      });

      await batch.commit();
      console.log('Tareas ordenadas exitosamente');
    } catch (error) {
      console.error('Error al ordenar tareas:', error);
      alert('Error al ordenar las tareas');
    }
  };

  const handleLogin = () => {
    // El efecto de onAuthStateChanged se encargará de actualizar el estado
  };

  const handleLogout = () => {
    setTasks([]);
  };

  if (loading) {
    return (
      <div className="App">
        <div className="list roundBorder">
          <div className="loading">Cargando...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <div className="list roundBorder">
        <UserHeader user={user} onLogout={handleLogout} />
        <DateDisplay />
        <Weather />
        <TaskForm 
          onAddTask={addTask} 
          onOrderTasks={orderTasks}
          onDeleteCompleted={deleteCompletedTasks}
        />
        <TaskList tasks={tasks} onToggleTask={toggleTask} />
      </div>
    </div>
  );
}

export default App;