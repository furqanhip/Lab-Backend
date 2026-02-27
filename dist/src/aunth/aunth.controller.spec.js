"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const aunth_controller_1 = require("./aunth.controller");
const aunth_service_1 = require("./aunth.service");
describe('AunthController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [aunth_controller_1.AunthController],
            providers: [aunth_service_1.AunthService],
        }).compile();
        controller = module.get(aunth_controller_1.AunthController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=aunth.controller.spec.js.map