"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const article_controller_1 = require("./article.controller");
const article_service_1 = require("./article.service");
describe('ArticlesController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [article_controller_1.ArticlesController],
            providers: [article_service_1.ArticlesService],
        }).compile();
        controller = module.get(article_controller_1.ArticlesController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=article.controller.spec.js.map