import React from 'react';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Upload from './pages/Upload';

export default function App(){
  return (
    <div style={{padding:20,fontFamily:'Arial, sans-serif'}}>
      <h1>SaaS RFP MVP</h1>
      <div style={{display:'flex', gap:20}}>
        <div style={{flex:1}}><Signup/></div>
        <div style={{flex:1}}><Login/></div>
      </div>
      <hr/>
      <Upload/>
    </div>
  );
}
