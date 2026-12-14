import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight, Boxes, CheckCircle2, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { api, session } from '../api/client';
import { ErrorState, Input } from '../components/ui';
export function Auth({ type }: { type: 'login' | 'register' }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [name, setName] = useState(''); const [surname, setSurname] = useState('');
  const [error, setError] = useState<unknown>(null); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false);
  if (session.get() && type === 'login') return <Navigate to="/" replace/>;
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(null); setBusy(true);
    try {
      if (type === 'login') { const result = await api.login(email, password); session.set(result.access_token); navigate('/', { replace: true }); }
      else { await api.register({ name, surname, email, password }); setDone(true); }
    } catch (e) { setError(e); } finally { setBusy(false); }
  }
  return <div className="auth-screen"><div className="auth-aside"><div className="auth-brand"><div className="brand-logo"><Boxes size={23}/></div><strong>shop<span>console</span></strong></div><div className="auth-aside-content"><div className="auth-pill">OPERATIONS, SIMPLIFIED</div><h1>Twój sklep.<br/><em>Pełna kontrola.</em></h1><p>Zarządzaj produktami, monitoruj zamówienia i kontroluj dostęp zespołu w jednym miejscu.</p><div className="auth-features"><span><CheckCircle2 size={17}/> Produkty i stany magazynowe</span><span><CheckCircle2 size={17}/> Zamówienia w czasie rzeczywistym</span><span><CheckCircle2 size={17}/> Role i kontrola dostępu</span></div></div><div className="auth-aside-footer">POWERED BY REACT + FASTAPI + AWS</div></div>
  <div className="auth-main"><div className="auth-form"><div className="auth-mobile-brand"><Boxes size={21}/> shopconsole</div><div className="auth-kicker"><ShieldCheck size={16}/> SECURE ACCESS</div><h2>{type === 'login' ? 'Witaj ponownie' : 'Utwórz konto'}</h2><p>{type === 'login' ? 'Zaloguj się, żeby zarządzać swoim sklepem.' : 'Zarejestruj konto w Shop Console.'}</p>
  {done ? <div className="success-message"><CheckCircle2 size={26}/><b>Konto utworzone!</b><p>Możesz teraz przejść do logowania. Dostęp do panelu zależy od przypisanych ról.</p><Link className="btn btn-primary" to="/login">Przejdź do logowania <ArrowRight size={17}/></Link></div> : <form onSubmit={submit} className="auth-fields">{type === 'register' && <div className="form-grid"><Input required label="Imię" value={name} onChange={e=>setName(e.target.value)} placeholder="Jan"/><Input required label="Nazwisko" value={surname} onChange={e=>setSurname(e.target.value)} placeholder="Kowalski"/></div>}<div className="field-icon"><Input required type="email" label="Adres e-mail" value={email} onChange={e=>setEmail(e.target.value)} placeholder="jan@example.com"/><Mail size={18}/></div><div className="field-icon"><Input required type="password" minLength={6} label="Hasło" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"/><LockKeyhole size={18}/></div>{error && <ErrorState compact error={error}/>}<button disabled={busy} className="btn btn-primary auth-submit" type="submit">{busy?'Przetwarzanie…':type==='login'?'Zaloguj się':'Zarejestruj się'}<ArrowRight size={18}/></button></form>}
  <div className="auth-switch">{type === 'login' ? <>Nie masz konta? <Link to="/register">Zarejestruj się</Link></> : <>Masz już konto? <Link to="/login">Zaloguj się</Link></>}</div><div className="auth-note">Twoje połączenie korzysta z autoryzacji JWT.</div></div></div></div>;
}
