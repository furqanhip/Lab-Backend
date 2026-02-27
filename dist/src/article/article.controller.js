"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticlesController = void 0;
let ArticlesController = class ArticlesController {
    articlesService;
    constructor(articlesService) {
        this.articlesService = articlesService;
    }
    async create(createArticleDto) {
        return new ArticleEntity(await this.articlesService.create(createArticleDto));
    }
    async findAll() {
        const articles = await this.articlesService.findAll();
        return articles.map((article) => new ArticleEntity(article));
    }
    async findDrafts() {
        const drafts = await this.articlesService.findDrafts();
        return drafts.map((draft) => new ArticleEntity(draft));
    }
    async findOne(id) {
        return new ArticleEntity(await this.articlesService.findOne(id));
    }
    async update(id, updateArticleDto) {
        return new ArticleEntity(await this.articlesService.update(id, updateArticleDto));
    }
    async remove(id) {
        return new ArticleEntity(await this.articlesService.remove(id));
    }
};
exports.ArticlesController = ArticlesController;
__decorate([
    Post(),
    ApiCreatedResponse({ type: ArticleEntity }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_b = typeof CreateArticleDto !== "undefined" && CreateArticleDto) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "create", null);
__decorate([
    Get(),
    ApiOkResponse({ type: ArticleEntity, isArray: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "findAll", null);
__decorate([
    Get('drafts'),
    ApiOkResponse({ type: ArticleEntity, isArray: true }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "findDrafts", null);
__decorate([
    Get(':id'),
    ApiOkResponse({ type: ArticleEntity }),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "findOne", null);
__decorate([
    Patch(':id'),
    ApiCreatedResponse({ type: ArticleEntity }),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, typeof (_c = typeof UpdateArticleDto !== "undefined" && UpdateArticleDto) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "update", null);
__decorate([
    Delete(':id'),
    ApiOkResponse({ type: ArticleEntity }),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ArticlesController.prototype, "remove", null);
exports.ArticlesController = ArticlesController = __decorate([
    Controller('articles'),
    ApiTags('articles'),
    __metadata("design:paramtypes", [typeof (_a = typeof ArticlesService !== "undefined" && ArticlesService) === "function" ? _a : Object])
], ArticlesController);
//# sourceMappingURL=article.controller.js.map