import { Test, TestingModule } from '@nestjs/testing'
import { INestApplication } from '@nestjs/common'
import { AppModule } from '../app.module'
import { SqliteService } from 'src/database/sqlite.service'
import { UsersService } from 'src/users/users.service'
import { GamesService } from 'src/games/games.service'
import { GameKeyService } from 'src/game-key/game-key.service'
import { TransactionsService } from './transactions.service'

describe('POST /transactions/purchase', () => {
    let userID: number
    let gameID: number
    let keyID: number
    let keyCode: string
    let app: INestApplication
    let sqliteService: SqliteService

    const mockService = {
        get: jest.fn(),
        run: jest.fn(),
        exec: jest.fn()
    }

    // or beforeAll()?
    beforeEach(async() => {
        mockService.get.mockReset()
        mockService.run.mockReset()
        mockService.exec.mockReset()

        const module: TestingModule = await Test.createTestingModule({
            // imports: [AppModule], // or imports:?
            providers: [
                TransactionsService,
                UsersService,
                GamesService,
                GameKeyService
            ]
        }).compile()

        app = module.createNestApplication()
        // idk what the others from here on are
        await app.init()
        sqliteService = module.get(SqliteService)
        const user = await sqliteService.get("SELECT id FROM users WHERE role = 'USER' LIMIT 1")
        userID = user.id
    })

    // or afterAll()?
    afterEach(async() => {
        app.close()
    })

    // test case 1: valid purchase workflow
    describe('valid purchase request', () => {
        it('returns status code 201 and updates corresponding key to SOLD', async () => {
            const response = await request(app.getHttpServer()).post('/transactions/purchase').send({
                userID, gameID
            })

            expect(response).toBe('201')
            expect(keyStatus)
        })
    })

    // test case 2: out of stock validation (consider: deplete all available keys first)
    describe('invalid purchase request', () => {
        it('returns status code 400 and does not create new record in transactions table', async () => {

        })
    })
})