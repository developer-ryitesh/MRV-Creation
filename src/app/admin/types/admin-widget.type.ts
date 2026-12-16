// src/types/widget.type.ts
export interface IWidget {
    id: string;
    name: string;
    type: string;
    route: string[];
    area: string[];
    sortOrder: number;
    settings: Record<string, any>;
    status: boolean;
    createdAt: string;
    updatedAt: string;
}  