import { Test, TestingModule } from '@nestjs/testing'
import { INestApplication } from '@nestjs/common'
import { SqliteService } from 'src/database/sqlite.service'
import { UsersService } from 'src/users/users.service'
import { GamesService } from 'src/games/games.service'
import { GameKeyService } from 'src/game-key/game-key.service'
import { TransactionsService } from './transactions.service'
import request from 'supertest'

describe('POST /transactions/purchase', () => {
    // let userID: number;
    // let gameID: number;
    const userID = 2;
    const gameID = 8;
    let keyID: number;
    let keyCode: string;
    let keyStatus: 'AVAILABLE' | 'SOLD';
    let app: INestApplication;
    let sqliteService: SqliteService;

    const mockService = {
        get: jest.fn(),
        run: jest.fn(),
        exec: jest.fn()
    };

    beforeEach(async() => {
        keyStatus = 'AVAILABLE'

        mockService.get.mockReset();
        mockService.run.mockReset();
        mockService.exec.mockReset();
        
        mockService.get.mockImplementation(
            async () => {

            }
        )

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TransactionsService,
                UsersService,
                GamesService,
                GameKeyService,
                { provide: SqliteService, useValue: mockService }
            ]
        }).compile();

        app = module.createNestApplication();
        await app.init();
    });

    afterEach(async() => {
        await app.close();
    });

    // test case 1: valid purchase workflow
    describe('valid purchase request', () => {
        it('returns status 201, assigned keyCode, and updates corresponding key to SOLD', async () => {
            mockService.get
                .mockResolvedValueOnce({
                    id: userID, role: 'USER'
                });
            
            const response = await request(app.getHttpServer()).post('/transactions/purchase').send({
                userID, gameID
            });

            expect(response.status).toBe(201);
            expect(response.body).toEqual({
                key: keyCode
            })
            expect(keyStatus).toBe('SOLD');
            // expect(mockService.run).toHaveBeenCalledWith();
        });
    });

    // test case 2: out of stock validation (consider: deplete all available keys first)
    describe('invalid purchase request', () => {
        it('returns status code 400 and does not create new record in transactions table', async () => {
            const response = await request(app.getHttpServer()).post('/transactions/purchase').send({
                userID, gameID
            })

            expect(response.status).toBe(400)
        })
    })

    // test case 3: game not found (or game does not exist)
    describe('nonexistent game', () => {
        it('catches missing record and returns status code 404', async () => {
            
        })
    })
})
