"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const aunth_service_1 = require("./aunth.service");
describe('AunthService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [aunth_service_1.AunthService],
        }).compile();
        service = module.get(aunth_service_1.AunthService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=aunth.service.spec.js.map