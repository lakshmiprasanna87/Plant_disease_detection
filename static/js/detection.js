async function uploadLeafImage(formData) {
  const res = await fetch('/api/detect', { method: 'POST', body: formData });
  return res.json();
}
