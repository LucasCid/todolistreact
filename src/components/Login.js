// import React, { useState } from 'react';
// import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
// import { auth } from '../firebase/config';
// import './Login.css';

// function Login({ onLogin }) {
//   const [isLogin, setIsLogin] = useState(true);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       if (isLogin) {
//         // Login
//         await signInWithEmailAndPassword(auth, email, password);
//       } else {
//         // Registro
//         await createUserWithEmailAndPassword(auth, email, password);
//       }
//       onLogin();
//     } catch (error) {
//       setError(error.message);
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="login-container">
//       <div className="login-form roundBorder">
//         <h2>{isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <input
//               type="email"
//               placeholder="Correo electrónico"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <input
//               type="password"
//               placeholder="Contraseña"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
//           {error && <div className="error-message">{error}</div>}
//           <button type="submit" disabled={loading} className="login-button">
//             {loading ? 'Cargando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
//           </button>
//         </form>
//         <p>
//           {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
//           <span 
//             className="toggle-link" 
//             onClick={() => setIsLogin(!isLogin)}
//           >
//             {isLogin ? 'Regístrate' : 'Inicia Sesión'}
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import './Login.css';

function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        // Login
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        // Registro
        await createUserWithEmailAndPassword(auth, email, password);
      }
      onLogin();
    } catch (error) {
      // Mensajes de error más amigables
      let errorMessage = 'Ha ocurrido un error';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No existe una cuenta con este correo electrónico';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Contraseña incorrecta';
          break;
        case 'auth/email-already-in-use':
          errorMessage = 'Ya existe una cuenta con este correo electrónico';
          break;
        case 'auth/weak-password':
          errorMessage = 'La contraseña debe tener al menos 6 caracteres';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Correo electrónico no válido';
          break;
        default:
          errorMessage = error.message;
      }
      
      setError(errorMessage);
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-form roundBorder">
        <div className="login-header">
          <h2>{isLogin ? 'Bienvenido de vuelta' : 'Crear nueva cuenta'}</h2>
          <p className="login-subtitle">
            {isLogin 
              ? 'Inicia sesión para continuar con tus tareas' 
              : 'Regístrate para comenzar a organizar tus tareas'
            }
          </p>
        </div>

        <form onSubmit={handleSubmit} className="login-form-content">
          {/* Campo de Email */}
          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          {/* Campo de Contraseña */}
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              placeholder={isLogin ? "Tu contraseña" : "Mínimo 6 caracteres"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
            />
          </div>

          {/* Mensaje de error */}
          {error && <div className="error-message">{error}</div>}

          {/* Botón principal */}
          <button type="submit" disabled={loading} className="login-button">
            {loading ? (
              <span className="loading-content">
                <span className="spinner"></span>
                Cargando...
              </span>
            ) : (
              isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'
            )}
          </button>
        </form>

        {/* Toggle entre login y registro */}
        <div className="login-footer">
          <p>
            {isLogin ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}
          </p>
          <button
            type="button"
            className="toggle-button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setEmail('');
              setPassword('');
            }}
          >
            {isLogin ? 'Crear cuenta nueva' : 'Iniciar sesión'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;