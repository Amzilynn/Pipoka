import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function DemoLogin({ role, onLogin }) {
  const { authenticate } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function enter() {
    setBusy(true); setError('');
    const accountRole = role === 'enfant' ? 'parent' : role;
    try {
      sessionStorage.setItem(`boblii-account:demo-${accountRole}:bubliiRole`, role);
      await authenticate('demo', { role: accountRole });
      onLogin();
    } catch (problem) { setError(problem.message); setBusy(false); }
  }
  return <div className="adult-login">
    <h2>Découvrez Boblii</h2>
    <p>Explorez cet espace avec des profils fictifs. Aucun compte, mot de passe ou accès caméra n’est nécessaire pour entrer.</p>
    <p>Les modifications restent dans votre navigateur. Utilisez uniquement des informations fictives.</p>
    {error && <p role="alert">{error}</p>}
    <button className="login-primary" type="button" disabled={busy} onClick={enter}>{busy ? 'Un instant…' : 'Explorer la démo'}</button>
  </div>;
}