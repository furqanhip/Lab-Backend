export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    create(createArticleDto: CreateArticleDto): Promise<any>;
    findAll(): Promise<any>;
    findDrafts(): Promise<any>;
    findOne(id: number): Promise<any>;
    update(id: number, updateArticleDto: UpdateArticleDto): Promise<any>;
    remove(id: number): Promise<any>;
}
