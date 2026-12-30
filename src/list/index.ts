import type {
	DatabaseRecordWithId,
	RiaoOrderDirection,
} from '../common/index.js';

export interface ListRequest {
	limit?: number;
	offset?: number;
	orderBy?: string;
	orderDirection?: RiaoOrderDirection;
}

export type ListResponse<
	T extends DatabaseRecordWithId = DatabaseRecordWithId,
> = T[];
