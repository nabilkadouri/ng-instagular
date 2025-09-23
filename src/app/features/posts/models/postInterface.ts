import {User } from "./author";

export interface Post {
id?: number,
image: string,
description: string,
title: string,
createdAt?: string,
author?: User,
likes?: User[]
}

export interface Page<T> {
    content?: T[];
    totalPages: number;
    totalElements: number;
    last: boolean;
    first: boolean;
  }

export interface PostRequest {
id?: number,
image?: string,
description?: string,
title?: string,
createdAt?: string,
author?: User
}

export interface Upload {
  filename: string
}


