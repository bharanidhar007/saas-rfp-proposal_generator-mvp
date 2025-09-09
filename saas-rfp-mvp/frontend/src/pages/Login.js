import React, {useState} from 'react';
export default function Login(){
  const [email,setEmail]=useState(''), [pass,setPass]=useState(''), [msg,setMsg]=useState('');
  async function submit(e){
    e.preventDefault();
    const res = await fetch((process.env.REACT_APP_API_URL || '') + '/api/auth/login', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({email, password: pass})
    });
    const j = await res.json();
    if(j.token) localStorage.setItem('token', j.token);
    setMsg(JSON.stringify(j));
  }
  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /> <br/>
        <input placeholder="password" type="password" value={pass} onChange={e=>setPass(e.target.value)} /> <br/>
        <button>Login</button>
      </form>
      <pre>{msg}</pre>
    </div>
  );
}
