import type { CancelablePromise } from '../core/CancelablePromise';
export declare class DefaultService {
    /**
     * @param id
     * @returns any Get The user Details
     * @throws ApiError
     */
    static getUser(id: string): CancelablePromise<{
        name: string;
        age: number;
        id: string;
    }>;
    /**
     * @param id
     * @returns any Get The user Details
     * @throws ApiError
     */
    static postUser(id: string): CancelablePromise<{
        name: string;
        age: number;
        id: string;
    }>;
}
//# sourceMappingURL=DefaultService.d.ts.map