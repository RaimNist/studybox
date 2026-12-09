const request = require('supertest');
const api = require('../api');

test('API принимает корректные данные', async () => {
  const data = {
    login: 'Student1',
    age: '20',
    email: 'student@mail.com',
    password: 'Password1',
    agreement: true
  };

  const response = await request(api)
    .post('/api/register')
    .send(data);

  expect(response.status).toBe(200);
  expect(response.headers['content-type'])
    .toContain('application/json');
  expect(response.body.valid).toBe(true);
  expect(response.body.errors).toEqual({
    login: '', age: '', email: '',
    password: '', agreement: ''
  });
});
