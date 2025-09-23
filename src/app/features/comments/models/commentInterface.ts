import { User } from "../../posts/models/author";
import { Post, PostRequest } from "../../posts/models/postInterface";

export interface Comment {
    id?: number,
    content: string,
    createdAt: string,
    author: User
}

export interface PostComment {
    id?: number,
    content: string,
    createdAt?: string,
    picture: PostRequest
}