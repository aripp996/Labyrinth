const API = 'http://localhost:3000/api/auth';
let token = null;

async function run() {
    console.log('--- 1. Testing Validation Failure ---');
    const rx = await fetch(`${API}/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'ts', email: 'invalid', password: '123' })
    });
    console.log('Validation Failure Status:', rx.status);
    console.log('Validation Failure Body:', await rx.json());

    console.log('\n--- 2. Testing Registration ---');
    const r1 = await fetch(`${API}/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: `testuser_${Date.now()}`, email: `test_${Date.now()}@test.com`, password: 'password123' })
    });
    console.log('Register Status:', r1.status);
    const body1 = await r1.json();
    console.log('Register Body:', body1);
    token = body1.accessToken;

    console.log('\n--- 3. Testing Protected /me Endpoint ---');
    const r3 = await fetch(`${API}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log('/me Status:', r3.status);
    console.log('/me Body:', await r3.json());

    console.log('\n--- 4. Testing Logout ---');
    const r4 = await fetch(`${API}/logout`, { method: 'POST' });
    console.log('Logout Status:', r4.status);
    console.log('Logout Body:', await r4.json());
}
run();
