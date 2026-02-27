import { ArticlesService } from './articles.service';
import { UpdateArticleDto } from './dto/update-article.dto';
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    findOne(id: number): void;
    update(id: number, updateArticleDto: UpdateArticleDto): void;
    remove(id: number): void;
}
