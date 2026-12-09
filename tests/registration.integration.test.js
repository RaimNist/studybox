const { validateForm } = require("../logic")

test('Проверка формы с валидными данными', () => {
    const data = {
        login: 'Student7',
        age: '20',
        email: 'student7@gmail.com',
        password: 'Test1234',
        agreement: true
    };

    // const result = validateForm(data);
    // expect(result.valid).toBe(true);
    // expect(result.errors).toEqual(true) ({
    //     login: '',
    //     age: '',
    //     email: '',
    //     password: '',
    //     agreement: ''
    // });
});

test('Проверка формы с валидными данными', () => {
    const data = {
        login: 'Student7',
        age: '20',
        email: 'student7gmail.com',
        password: 'Test1234',
        agreement: true
    };

    const result = validateForm(data);

    expect(result.valid).toBe(false);

    expect(result.errors.email).not.toBe('');

    expect(typeof result.errors.email).toBe('string');

    expect(result.errors.login).toBe('');
    expect(result.errors.age).toBe('');
    expect(result.errors.password).toBe('');
    expect(result.errors.agreement).toBe('');
});

test('Проверка формы с валидными данными', () => {
    const data = {
        login: '7student7',
        age: '20',
        email: 'student7@gmail.com',
        password: 'Test1234',
        agreement: true
    };

    const result = validateForm(data);

    expect(result.valid).toBe(false);

    expect(result.errors.login).not.toBe('');

    expect(typeof result.errors.login).toBe('string');

    expect(result.errors.email).toBe('');
    expect(result.errors.age).toBe('');
    expect(result.errors.password).toBe('');
    expect(result.errors.agreement).toBe('');
});

test('Проверка формы с валидными данными', () => {
    const data = {
        login: 'Student7',
        age: '20.6',
        email: 'student7@gmail.com',
        password: 'Test1234',
        agreement: true
    };

    const result = validateForm(data);

    expect(result.valid).toBe(false);

    expect(result.errors.age).not.toBe('');

    expect(typeof result.errors.age).toBe('string');

    expect(result.errors.email).toBe('');
    expect(result.errors.login).toBe('');
    expect(result.errors.password).toBe('');
    expect(result.errors.agreement).toBe('');
});

test('Проверка формы с валидными данными', () => {
    const data = {
        login: 'Student7',
        age: '20',
        email: 'student7@gmail.com',
        password: 'Test',
        agreement: true
    };

    const result = validateForm(data);

    expect(result.valid).toBe(false);

    expect(result.errors.password).not.toBe('');

    expect(typeof result.errors.password).toBe('string');

    expect(result.errors.email).toBe('');
    expect(result.errors.login).toBe('');
    expect(result.errors.age).toBe('');
    expect(result.errors.agreement).toBe('');
});

test('Проверка формы с валидными данными', () => {
    const data = {
        login: 'Student7',
        age: '20',
        email: 'student7@gmail.com',
        password: 'Test1234',
        agreement: false
    };

    const result = validateForm(data);

    expect(result.valid).toBe(false);

    expect(result.errors.agreement).not.toBe('');

    expect(typeof result.errors.agreement).toBe('string');

    expect(result.errors.email).toBe('');
    expect(result.errors.login).toBe('');
    expect(result.errors.age).toBe('');
    expect(result.errors.password).toBe('');
});