import request from 'supertest';
import { app } from './index';

describe('API Testleri', () => {
    
    it('GET / -> Karşılama mesajı dönmeli', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Merhaba.');
    });

    // Toplama 
    it('POST /sumAllOfTheWorld -> İki sayıyı doğru toplamalı', async () => {
        const payload = {
            first: 10,
            second: 20
        };

        const response = await request(app)
            .post('/sumAllOfTheWorld')
            .send(payload);

        expect(response.status).toBe(200);
        expect(response.body.result).toBe(30);
    });

    it('POST /sumAllOfTheWorld -> Sayı olmayan veri gelirse hata dönmeli', async () => {
        const payload = {
            first: "on",
            second: 20
        };

        const response = await request(app)
            .post('/sumAllOfTheWorld')
            .send(payload);

        expect(response.status).toBe(400);
    });
});