
export interface TodoImage {
  id: number;
  imageName: string;
}

export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: TodoImage[];
}

export interface ApiResponse<T = unknown> {
  data: T;
  errors: string[];
  statusCode: number;
}

export interface CreateTodo {
  name: string;
  description: string;
  images?: File[];
}

export interface UpdateTodo {
  id: number;
  name: string;
  description: string;
}

export interface TodoQueryParams {
  query?: string;
  PageNumber?: number;
  PageSize?: number;
}

export type GetTodosResponse = ApiResponse<Todo[]>;

export type GetTodoByIdResponse = ApiResponse<Todo>;
