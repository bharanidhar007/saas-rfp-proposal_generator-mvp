import React, {useState} from 'react';
export default function Upload(){
  const [file,setFile]=useState(null);
  const [result,setResult]=useState(null);
  const token = localStorage.getItem('token');
  async function submit(e){
    e.preventDefault();
    if(!file) return alert('select a file');
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch((process.env.REACT_APP_API_URL || '') + '/api/files/upload', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token },
      body: fd
    });
    const j = await res.json();
    setResult(j);
  }
  return (
    <div>
      <h2>Upload RFP (docx/pdf/txt)</h2>
      <form onSubmit={submit}>
        <input type="file" onChange={e=>setFile(e.target.files[0])} /><br/>
        <button>Upload & Generate</button>
      </form>
      {result && (
        <div>
          <h3>Download</h3>
          {result.docxUrl ? <a href={result.docxUrl} target="_blank" rel="noreferrer">Download DOCX</a> : <span>No S3 configured</span>}
          <br/>
          {result.pdfUrl ? <a href={result.pdfUrl} target="_blank" rel="noreferrer">Download PDF</a> : null}
          <pre style={{whiteSpace:'pre-wrap', maxHeight:300, overflow:'auto'}}>{JSON.stringify(result.structuredDraft, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
