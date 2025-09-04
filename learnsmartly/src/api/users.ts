// src/api/users.ts
export interface SignUpData {
  username: string;
  email: string;
  password: string;
}

export async function signUp(data: SignUpData) {
  const res = await fetch('http://127.0.0.1:8000/api/users/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || err.message || 'Signup failed');
  }
  return await res.json();
}
