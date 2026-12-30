import type {
	DatabaseRecordWithId,
	RiaoOrderDirection,
} from '../common/index.js';
import type { ListRequest } from '../list/index.js';

export interface RiaoSearchCondition {
	column: string;
	operator: '=' | '<' | '<=' | '>' | '>=' | 'LIKE' | 'INARRAY' | 'BETWEEN';
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	value: string | number | boolean | null | any[];
	minValue?: string | number;
	maxValue?: string | number;
}

export type AggregateFunction = 'count' | 'sum' | 'avg' | 'min' | 'max';

export interface RiaoAggregateColumn {
	column: string;
	function: AggregateFunction;
	alias?: string;
}

export type RiaoOrder = Record<string, RiaoOrderDirection>;

export interface SearchRequest extends ListRequest {
	columns?: string[];
	where?: RiaoSearchCondition[];
	aggregates?: RiaoAggregateColumn[];
	groupBy?: string[];
	order?: RiaoOrder;
}

export interface SearchResponse<
	T extends DatabaseRecordWithId = DatabaseRecordWithId,
> {
	records: T[];
	count: number;
}
