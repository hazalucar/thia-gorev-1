import express, { Request, Response } from 'express';

export const app = express();
const port = 3000;

app.use(express.json());

interface SumRequest {
    first: number;
    second: number;
}

app.get('/', (req: Request, res: Response) => {
    res.send('Merhaba.');
});

app.post('/sumAllOfTheWorld', (req: Request, res: Response) => {
    const { first, second } = req.body as SumRequest;

    if (typeof first !== 'number' || typeof second !== 'number') {
         res.status(400).json({ error: 'Lütfen "first" ve "second" alanlarına sayısal değer giriniz.' });
         return;
    }

    const sum = first + second;

    res.json({
        result: sum
    });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server http://127.0.0.1:${port} adresinde çalışıyor.`);
    });
}