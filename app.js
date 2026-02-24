const endpoint = '/api/graphql';
const askBtn = document.getElementById('askBtn');
const questionInput = document.getElementById('question');
const responseBox = document.getElementById('responseBox');

function setLoading(isLoading){
  askBtn.disabled = isLoading;
  askBtn.textContent = isLoading ? 'Asking...' : 'Ask';
}

function showResult(text){
  responseBox.textContent = text;
}

async function ask(){
  const question = questionInput.value.trim();
  if(!question) return;
  setLoading(true);
  showResult('Loading...');

  // A simple GraphQL wrapper: we'll try a common mutation/query shape and show raw response.
  const gql = `mutation Chat($question: String!) { chat(question: $question) { response } }`;

  try{
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: gql, variables: { question } })
    });

    const status = res.status;
    const contentType = res.headers.get('content-type') || '';
    const text = await res.text();

    // Helpful debug info in console
    console.debug('GraphQL response', { status, contentType, text });

    if (!text || text.trim() === '') {
      showResult(`Empty response (status ${status}). Check network/endpoint and CORS or auth.`);
      return;
    }

    // If JSON, parse and try to extract common fields
    if (contentType.includes('application/json')) {
      let json;
      try {
        json = JSON.parse(text);
      } catch (e) {
        showResult('Invalid JSON response: ' + e.message + '\n\n' + text);
        return;
      }

      if (json.data) {
        const d = json.data;
        const candidates = [
          d.chat && (d.chat.response || d.chat.text),
          d.answer,
          d.response,
          d.result
        ];
        const found = candidates.find(x => x !== undefined && x !== null);
        if (found) showResult(typeof found === 'string' ? found : JSON.stringify(found, null, 2));
        else showResult(JSON.stringify(json, null, 2));
      } else {
        showResult('GraphQL error:\n' + JSON.stringify(json, null, 2));
      }
    } else {
      // Non-JSON reply (could be HTML error page, CORS response, or auth page)
      showResult(`Non-JSON response (status ${status}):\n` + text);
    }
  }catch(err){
    showResult('Request failed: ' + err.message);
  }finally{
    setLoading(false);
  }
}

askBtn.addEventListener('click', ask);
questionInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') ask(); });
