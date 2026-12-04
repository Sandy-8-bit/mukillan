"use server";
export async function contactAction(_state: {status: string; message: string}, formData: FormData) {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) return {status: 'error', message: 'Please fill in all fields with a valid email.'};
  console.log('Portfolio contact form stub received a submission.');
  return {status: 'success', message: 'Thanks! This demo form is not connected yet. Please email me directly.'};
}
